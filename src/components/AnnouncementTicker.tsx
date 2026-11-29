"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { Pause, Play, X } from "lucide-react";

// Mirrors the payload of GET /api/announcements. Verified against the live
// backend: it sends `message`, NOT `description`, and carries isActive /
// startAt / endAt / displayOrder, all of which decide whether and in what
// order an item may appear.
type ApiAnnouncement = {
  id: string;
  // Nullable in practice: an editor can fill only `message` (seen live).
  title?: string | null;
  message?: string | null;
  link?: string | null;
  linkText?: string | null;
  isActive?: boolean;
  displayOrder?: number;
  startAt?: string | null;
  endAt?: string | null;
  createdAt?: string;
};

// What this component renders. `description` is fed from the API's `message`.
type Announcement = {
  id: string;
  title: string;
  description?: string | null;
  link?: string | null;
  linkText?: string | null;
  priority?: string;
  createdAt?: string;
};

type AnnouncementResponse = {
  success?: boolean;
  data?: ApiAnnouncement[];
  announcements?: ApiAnnouncement[];
};

/**
 * Turn the raw API list into what the bar should actually display.
 *
 * The backend publishes scheduling metadata that the ticker previously
 * ignored, so deactivated and expired notices rendered anyway — at the time
 * of writing the feed contains one item whose endAt has already passed.
 * Honouring it here is the difference between "fetching" and "fetching
 * properly".
 *
 *   isActive === false   -> hidden
 *   startAt in future    -> not yet live, hidden
 *   endAt in past        -> expired, hidden
 *
 * Ordering follows displayOrder, then newest first as a tiebreak, since the
 * whole feed currently shares displayOrder 0.
 */
function toDisplayList(items: ApiAnnouncement[]): Announcement[] {
  const now = Date.now();

  return items
    .filter((a) => {
      if (a.isActive === false) return false;
      // nothing to show
      if (!a.title?.trim() && !a.message?.trim()) return false;
      if (a.startAt && new Date(a.startAt).getTime() > now) return false;
      if (a.endAt && new Date(a.endAt).getTime() < now) return false;
      return true;
    })
    .sort((a, b) => {
      const order = (a.displayOrder ?? 0) - (b.displayOrder ?? 0);
      if (order !== 0) return order;
      return (
        new Date(b.createdAt ?? 0).getTime() -
        new Date(a.createdAt ?? 0).getTime()
      );
    })
    .map((a) => {
      // `title` can be null (message-only notices). Calling .trim() on it used
      // to throw inside the fetch try-block, which emptied the whole list, so
      // no announcement showed at all. Fall back to the message as headline.
      const title = a.title?.trim() || a.message?.trim() || "";
      const message = a.message?.trim() || "";
      return {
        id: a.id,
        title,
        // Editors routinely paste the same text into both title and message;
        // rendering both prints the announcement twice, so treat an identical
        // message as absent.
        description: message && message !== title ? message : null,
        link: toHref(a.link),
        linkText: a.linkText ?? null,
        createdAt: a.createdAt,
      };
    });
}

/** Links to sfjbs.com itself become site-relative so they open in the same tab
 *  (and work on preview deploys); other sites stay absolute. */
function toHref(link?: string | null): string | null {
  if (!link?.trim()) return null;
  try {
    const url = new URL(link.trim());
    if (/(^|\.)sfjbs\.com$/i.test(url.hostname)) {
      return `${url.pathname}${url.search}${url.hash}` || "/";
    }
    return url.toString();
  } catch {
    return link.trim(); // already relative, e.g. "/events"
  }
}

// Marquee scrolls right -> left (translateX 0 to -50%). To reverse direction,
// swap the keyframe's `from`/`to` values below.
//
// On: the bar scrolls. Set to false to hold it still — the still layout
// (no edge fade, left-aligned) is wired up and comes back automatically.
const MARQUEE_ENABLED = true;

/**
 * Announcement text is plain text from the CMS (not sanitised), so it is never
 * rendered as HTML. Only these are styled:
 *   **text** or *text*   -> bold
 *   "Stall No. 30"       -> amber highlight (any stall number)
 *   a call to action      -> amber underline: from "book / register / enquire /
 *                            enrol / apply / join / sign up" to the next
 *                            "—", "·", "|" or the end of the message, e.g.
 *                            "book a 15-minute meeting with our team"
 */
const HIGHLIGHT_RE =
  /(Stall\s+No\.?\s*\d+)|(\b(?:book|register|enquire|enroll?|apply|join|sign\s+up)\b[^—·|]*)/gi;

function renderHighlights(text: string, keyPrefix: string) {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(HIGHLIGHT_RE)) {
    const start = m.index ?? 0;
    if (start > last) out.push(text.slice(last, start));
    if (m[1]) {
      out.push(
        <span key={`${keyPrefix}-s${start}`} className="font-bold text-[#FFC83D]">
          {m[1]}
        </span>,
      );
    } else {
      // keep trailing spaces outside the underline
      const cta = m[2].trimEnd();
      out.push(
        <span
          key={`${keyPrefix}-c${start}`}
          className="underline decoration-[#FFC83D] decoration-2 underline-offset-[5px]"
        >
          {cta}
        </span>,
      );
      if (cta.length < m[2].length) out.push(m[2].slice(cta.length));
    }
    last = start + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function renderEmphasis(text: string) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, i) => {
    const bold = part.match(/^\*\*([^*]+)\*\*$/) ?? part.match(/^\*([^*]+)\*$/);
    return bold ? (
      <strong key={i} className="font-bold text-white">
        {renderHighlights(bold[1], `b${i}`)}
      </strong>
    ) : (
      <React.Fragment key={i}>{renderHighlights(part, `t${i}`)}</React.Fragment>
    );
  });
}

/**
 * Event badge at the left of the hero strip ("MHES 2026" + "LIVE · 2–3 DEC").
 * Shown until the event ends; after that the strip is just the messages.
 * EVENT_LOGO_SRC: set to "/events/mhes-2026-logo-white.svg" once a white,
 * transparent logo is added to /public; until then a text label shows.
 */
const EVENT_BADGE = {
  label: "MHES 2026",
  live: "Live · 2–3 Dec",
  href: "/events",
  endsAt: "2026-12-03T18:00:00+05:30",
};
const EVENT_LOGO_SRC: string | null = null;

// Full scroll cycle in the hero strip (one pass of the messages).
const HERO_CYCLE_DESKTOP_S = 60;
const HERO_CYCLE_MOBILE_S = 48;

const PIXELS_PER_SECOND = 30; // constant visual speed regardless of item count
const MIN_DURATION_SECONDS = 20; // floor so a short list doesn't fly past

/**
 * variant "bar":  fixed full-width strip at the very top of the page.
 * variant "hero": no background bar of its own; sits across the bottom edge of
 *                 the home hero (place it inside a `relative` container).
 */
export default function AnnouncementTicker({
  variant = "bar",
}: {
  variant?: "bar" | "hero";
}) {
  const isHero = variant === "hero";
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [closed, setClosed] = useState(false);
  const [paused, setPaused] = useState(false);
  const [shouldAnimate, setShouldAnimate] = useState(MARQUEE_ENABLED);
  const [duration, setDuration] = useState(MIN_DURATION_SECONDS);
  // How many copies of the announcement list make up ONE marquee group. The
  // track animates by translating -50%, i.e. exactly one group width. If a
  // group is narrower than the visible strip, that translation ends before
  // the copy behind it arrives and a blank gap crosses the bar every cycle.
  // Repeating short content until a group outgrows the container closes it.
  const [repeat, setRepeat] = useState(1);

  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const firstGroupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadAnnouncements() {
      try {
        const response = await fetch("/api/announcements", {
          method: "GET",
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Failed to fetch announcements");
        }

        const result: AnnouncementResponse | Announcement[] =
          await response.json();
        const items = Array.isArray(result)
          ? result
          : (result.data ?? result.announcements ?? []);

        if (!cancelled) {
          setAnnouncements(toDisplayList(items));
        }
      } catch (error) {
        console.error("Announcement fetch failed:", error);
        if (!cancelled) {
          setAnnouncements([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadAnnouncements();

    return () => {
      cancelled = true;
    };
  }, []);

  // Measure the real (non-duplicated) content to decide whether it needs to
  // scroll at all, and to pick a duration that keeps scroll speed constant
  // no matter how many announcements are active.
  // const measure = useCallback(() => {
  //   const group = firstGroupRef.current;
  //   const container = containerRef.current;
  //   if (!group || !container) return;

  //   const contentWidth = group.scrollWidth;
  //   const fits = contentWidth <= container.clientWidth;

  //   setShouldAnimate(!fits);
  //   if (!fits) return;

  //   setDuration(
  //     Math.max(MIN_DURATION_SECONDS, contentWidth / PIXELS_PER_SECOND),
  //   );
  // }, []);
  const measure = useCallback(() => {
    const group = firstGroupRef.current;
    const container = containerRef.current;
    if (!group || !container) return;

    const groupWidth = group.getBoundingClientRect().width;
    const containerWidth = container.clientWidth;

    // Scroll unconditionally — a single short notice moves just like a long
    // list. Previously this only animated when the content overflowed, so
    // anything that fitted sat motionless.
    setShouldAnimate(MARQUEE_ENABLED);
    if (!MARQUEE_ENABLED || groupWidth <= 0 || containerWidth <= 0) return;

    // Width of the list at a single repeat, used to work out how many copies
    // are needed to cover the strip.
    const unitWidth = groupWidth / repeat;
    if (unitWidth <= 0) return;

    const needed = Math.max(1, Math.ceil(containerWidth / unitWidth) + 1);
    if (needed !== repeat) {
      setRepeat(needed);
      return; // re-measure once the extra copies are laid out
    }

    const next = isHero
      ? window.matchMedia("(min-width: 640px)").matches
        ? HERO_CYCLE_DESKTOP_S
        : HERO_CYCLE_MOBILE_S
      : Math.max(MIN_DURATION_SECONDS, groupWidth / PIXELS_PER_SECOND);
    // Ignore sub-pixel resize noise — changing animation-duration mid-flight
    // makes the track visibly jump.
    setDuration((prev) => (Math.abs(prev - next) < 0.5 ? prev : next));
  }, [repeat, isHero]);

  useEffect(() => {
    measure();

    const container = containerRef.current;
    if (!container || typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }

    const observer = new ResizeObserver(() => measure());
    observer.observe(container);
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure, announcements]);

  if (loading || closed || announcements.length === 0) {
    return null;
  }

  const visible = announcements;
  const showBadge = Date.now() < Date.parse(EVENT_BADGE.endsAt);

  const hasUrgent = visible.some(
    (a) => a.priority === "URGENT" || a.priority === "HIGH",
  );

  // const renderItem = (a: Announcement, key: string, focusable: boolean) => {
  //   const urgent = a.priority === "URGENT" || a.priority === "HIGH";
  //   const fresh = isNew(a.createdAt);

  //   return (
  //     <div
  //       key={key}
  //       className="flex shrink-0 items-center gap-2.5 whitespace-nowrap px-6 text-sm"
  //     >
  //       {urgent && (
  //         <span className="relative flex h-1.5 w-1.5 shrink-0">
  //           <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-300 opacity-75" />
  //           <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-red-300" />
  //         </span>
  //       )}

  //       {fresh && !urgent && (
  //         <span className="shrink-0 rounded-full bg-white px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#07152f]">
  //           New
  //         </span>
  //       )}

  //       <span className="font-medium text-white">{a.title}</span>

  //       {a.description && (
  //         <span className="hidden text-white/60 lg:inline">
  //           — {a.description}
  //         </span>
  //       )}

  //       {a.link && (
  //         <a
  //           href={a.link}
  //           target={a.link.startsWith("http") ? "_blank" : undefined}
  //           rel={a.link.startsWith("http") ? "noopener noreferrer" : undefined}
  //           tabIndex={focusable ? 0 : -1}
  //           className="group inline-flex items-center gap-1 font-semibold text-white underline decoration-white/40 underline-offset-4 transition hover:decoration-white"
  //         >
  //           {a.linkText || "Learn more"}
  //           <ExternalLink className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
  //         </a>
  //       )}

  //       <span
  //         aria-hidden
  //         className="ml-3 h-1 w-1 shrink-0 rounded-full bg-white/20"
  //       />
  //     </div>
  //   );
  // };

  const renderItem = (a: Announcement, key: string, focusable: boolean) => {
    const urgent = a.priority === "URGENT" || a.priority === "HIGH";

    const content = (
      <>
        {urgent && (
          <span className="relative flex h-1.5 w-1.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-300 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-red-300" />
          </span>
        )}

        <span
          className={`text-white ${isHero ? "font-semibold" : "font-medium"}`}
        >
          {renderEmphasis(a.title)}
        </span>

        {a.description && (
          <span className="hidden text-white/60 lg:inline">
            — {renderEmphasis(a.description)}
          </span>
        )}

        {a.linkText && (
          <span className="ml-1 shrink-0 font-bold text-white underline underline-offset-2">
            {a.linkText}
          </span>
        )}

        {/* Separator between items in the marquee. With scrolling off there is
            only one item, so the dot would just dangle after it. */}
        {MARQUEE_ENABLED &&
          (isHero ? (
            // grey diamond between messages
            <span
              aria-hidden
              className="ml-8 h-[7px] w-[7px] shrink-0 rotate-45 bg-[#A8B3CF]"
            />
          ) : (
            <span
              aria-hidden
              className="ml-3 h-1 w-1 shrink-0 rounded-full bg-white/20"
            />
          ))}
      </>
    );

    return (
      <div
        key={key}
        className={`${
          MARQUEE_ENABLED
            ? "flex shrink-0 items-center whitespace-nowrap"
            : "flex min-w-0 items-center whitespace-nowrap"
        } ${
          // hero: 13px on phones, 15px from 640px up
          isHero ? "text-[13px] sm:text-[15px]" : "text-sm"
        }`}
      >
        {a.link ? (
          <a
            href={a.link}
            target={a.link.startsWith("http") ? "_blank" : undefined}
            rel={a.link.startsWith("http") ? "noopener noreferrer" : undefined}
            tabIndex={focusable ? 0 : -1}
            className={`flex items-center gap-2.5 transition-opacity hover:opacity-85 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
              isHero ? "pl-8" : "px-6 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0040E8]"
            }`}
          >
            {content}
          </a>
        ) : (
          <div className={`flex items-center gap-2.5 ${isHero ? "pl-8" : "px-6"}`}>
            {content}
          </div>
        )}
      </div>
    );
  };

  const trackStyle = shouldAnimate
    ? ({
        "--marquee-duration": `${duration}s`,
        "--marquee-state": paused ? "paused" : "running",
      } as CSSProperties)
    : undefined;

  return (
    <section
      aria-label="Announcements"
      className={
        isHero
          ? "absolute inset-x-0 bottom-0 z-20 w-full"
          : "fixed left-0 top-0 z-[100] w-full"
      }
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className={
          isHero
            ? // deep navy with a 2px SFJ-indigo line along the top
              // (colour set inline below: globals.css's unlayered
              // `* { border-color }` overrides Tailwind border-colour classes)
              "border-0 border-t-2 border-solid bg-[#0B1B3F]"
            : hasUrgent
              ? "bg-gradient-to-r from-red-600 via-rose-600 to-red-600"
              : "bg-gradient-to-r from-[#0040E8] via-[#2364EC] to-[#0040E8]"
        }
        style={isHero ? { borderTopColor: "#4F46E5" } : undefined}
      >
        <div
          className={`mx-auto flex max-w-[1280px] items-center gap-3 px-4 sm:px-6 lg:px-8 ${
            isHero
              ? // exact px (the site's root rem is smaller than 16px);
                // right padding leaves room for the video pause button
                "h-[40px] pr-16 sm:h-[44px] sm:pr-16 lg:pr-16"
              : "h-8"
          }`}
        >
          {/* Event badge (hero only, until the event ends) */}
          {isHero && showBadge && (
            <a
              href={EVENT_BADGE.href}
              tabIndex={-1}
              aria-hidden="true"
              className="flex shrink-0 items-center gap-2.5"
            >
              {EVENT_LOGO_SRC ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={EVENT_LOGO_SRC} alt="" className="h-[22px] w-auto sm:h-7" />
              ) : (
                <span className="rounded-[4px] border-[1.5px] border-white px-2 py-0.5 text-[11px] font-extrabold tracking-wide text-white sm:text-xs">
                  {EVENT_BADGE.label}
                </span>
              )}
              <span className="hidden items-center gap-1.5 rounded-full bg-[#FFC83D] px-2.5 py-[3px] text-[10px] font-extrabold uppercase tracking-wider text-[#0B1B3F] sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0B1B3F]" />
                {EVENT_BADGE.live}
              </span>
            </a>
          )}

          {/* Marquee */}
          <div
            ref={containerRef}
            className={
              // The edge fade exists so marquee items slide in and out of
              // view. Held still it just eats the first and last words, so
              // it only applies while scrolling.
              MARQUEE_ENABLED
                ? "relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent_0,black_24px,black_calc(100%-24px),transparent_100%)]"
                : "relative min-w-0 flex-1 overflow-hidden"
            }
          >
            <div
              ref={trackRef}
              style={trackStyle}
              className={
                shouldAnimate
                  ? "marquee-track flex w-max items-center"
                  : "flex w-full items-center justify-center"
              }
            >
              <div ref={firstGroupRef} className="flex shrink-0 items-center">
                {Array.from({ length: repeat }, (_, r) =>
                  visible.map((a, i) =>
                    // Only the first copy is reachable by keyboard; the rest
                    // are visual padding and must not add tab stops.
                    renderItem(a, `a-${r}-${i}`, r === 0),
                  ),
                )}
              </div>

              {shouldAnimate && (
                <div aria-hidden="true" className="flex shrink-0 items-center">
                  {Array.from({ length: repeat }, (_, r) =>
                    visible.map((a, i) => renderItem(a, `b-${r}-${i}`, false)),
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Controls */}
          {/* In the hero the video's own pause button sits at this corner, so
              the ticker relies on pause-on-hover / pause-on-focus instead of a
              second, identical icon. */}
          <div className="ml-1 flex shrink-0 items-center gap-0.5">
            {shouldAnimate && !isHero && (
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={
                  paused ? "Play announcements" : "Pause announcements"
                }
                aria-pressed={paused}
                className="flex h-8 w-8 items-center justify-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                {paused ? (
                  <Play className="h-3.5 w-3.5" />
                ) : (
                  <Pause className="h-3.5 w-3.5" />
                )}
              </button>
            )}

            {!isHero && (
              <button
                type="button"
                onClick={() => setClosed(true)}
                aria-label="Close announcements"
                className="flex h-8 w-8 items-center justify-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          from {
            transform: translate3d(0, 0, 0);
          }

          to {
            transform: translate3d(-50%, 0, 0);
          }
        }

        .marquee-track {
          animation: marquee var(--marquee-duration, 30s) linear infinite;
          animation-play-state: var(--marquee-state, running);
          will-change: transform;
          transform: translate3d(0, 0, 0);
          backface-visibility: hidden;
          -webkit-font-smoothing: antialiased; /* stops glyph reflow during transform */
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
