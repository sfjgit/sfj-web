/*
 * ⚠ PENDING WORK ON THIS PAGE
 * ─────────────────────────────────────────────────────────────────────────────
 * 1. Registration ("Book a meeting") form: switched OFF via FORM_ENABLED in
 *    content.ts. The code is kept; the steps to switch it on (webhook URL, Vercel
 *    env vars, end-to-end test) are written above FORM_ENABLED. Get the project
 *    owner's go-ahead before enabling it.
 * 2. Content still to confirm with the organiser (content.ts):
 *    EVENT_END_ISO (assumed 3 Dec 2026, 18:00 IST), CONTACT_PHOTO (Nitin's
 *    headshot), WHY_VISIT / WHY_VISIT_PHOTO and TESTIMONIALS (these sections stay
 *    hidden until they have real, approved content).
 */
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { Geist } from "next/font/google";
import styles from "./mhes.module.css";
import {
  CONTACT,
  CONTACT_PHOTO,
  DEPARTMENTS,
  DEPT_FILTERS,
  DEPT_SECTION,
  ECAP_CARDS,
  EMPLOYER_SECTION,
  EVENT,
  EVENT_END_ISO,
  EVENT_START_ISO,
  FAN_STYLE,
  FLOAT_CARDS,
  FORM_ENABLED,
  FUNDING,
  HERO,
  HERO_SRC,
  ICS_HREF,
  MAPS_HREF,
  MIGRATION,
  NEP_LINE,
  OG_IMAGE,
  PAGE_URL,
  QR_SRC,
  QUOTE,
  REGIONS,
  SITE_URL,
  SUMMIT_LOGO_SRC,
  TALENT_MAP,
  TESTIMONIALS,
  TICKER,
  // TOPICS,
  VALUE,
  WHO_WE_ARE,
  WHY_VISIT,
  WHY_VISIT_PHOTO,
} from "./content";
import SourcesLine from "./components/SourcesLine";
import { ORGANIZATION_ID } from "@/config/site";
import Countdown from "./components/Countdown";
import CountUp from "./components/CountUp";
import RegionTabs from "./components/RegionTabs";
import DeptFilter from "./components/DeptFilter";
import MeetingForm from "./components/MeetingForm";
import Enhancements from "./components/Enhancements";
import ArrowIcon from "./components/ArrowIcon";
// import TopicRows from "./components/TopicRows";

/* The live site already loads Geist; this keeps the route self-contained. */
const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--mhes-font",
});

const TITLE = "SFJ at MHES 2026 Mumbai | AI-Ready Campuses | Stall 30";
const DESCRIPTION =
  "Meet SFJ at Stall 30, MHES 2026, Hotel Sahara Star, Mumbai, 2–3 Dec. NEP-aligned AI & Cloud skilling, faculty enablement, certification and placement.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/events" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    siteName: "SFJ Business Solutions",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_IN",
    images: [
      {
        url: `${SITE_URL}${OG_IMAGE}`,
        width: 1200,
        height: 630,
        alt: "SFJ at MHES 2026, Stall 30, Hotel Sahara Star, Mumbai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE_URL}${OG_IMAGE}`],
  },
};

/* Fully static: all content is in the HTML at build time. */
export const dynamic = "force-static";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Event",
      "@id": `${PAGE_URL}#event`,
      name: "SFJ Business Solutions at MHES 2026 (Stall 30)",
      description: DESCRIPTION,
      startDate: EVENT_START_ISO,
      endDate: EVENT_END_ISO,
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      url: PAGE_URL,
      image: [`${SITE_URL}${OG_IMAGE}`],
      location: {
        "@type": "Place",
        name: "Hotel Sahara Star",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Mumbai",
          addressRegion: "Maharashtra",
          addressCountry: "IN",
        },
      },
      organizer: { "@id": ORGANIZATION_ID },
    },
  ],
};

const ROOT_ID = "mhes-2026";
const css = (vars: Record<string, string | number>) => vars as CSSProperties;

/** Keeps short hyphenated words ("PL-300", "50-hour", "NEP-aligned") on one
 *  line: browsers may otherwise break right after the hyphen ("PL-" / "300").
 *  Longer compounds ("NSDC-empanelled") may still break at the hyphen when they
 *  don't fit a narrow card, which is the right place to break them. */
const keepHyphens = (text: string) =>
  text.split(/(\S+-\S+)/).map((part, i) =>
    /\S-\S/.test(part) && part.length <= 12 ? (
      <span key={i} className={styles.nowrap}>
        {part}
      </span>
    ) : (
      part
    ),
  );

export default function MhesEventPage() {
  return (
    <div id={ROOT_ID} className={`${styles.root} ${geist.variable}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Runs while the HTML is still parsing, before the hero is drawn: puts the
          hero in its "before entrance" pose so the GSAP entrance starts on the very
          first frame without a jump. Skipped for reduced motion; mhes.module.css has
          a CSS fallback that finishes the pose if JavaScript never runs. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.getElementById(${JSON.stringify(ROOT_ID)}).setAttribute("data-intro","")}catch(e){}`,
        }}
      />
      <a href="#main" className={styles.skip}>
        Skip to content
      </a>

      {/* No page header: the page sits under sfjbs.com's own site navbar. */}
      <main id="main">
        {/* 1 ─ Hero (Engage pattern: photo stage · white shape · ticket CTA · angled band · ticker) */}
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroStage}>
            <div className={styles.heroPhoto}>
              <Image
                src={HERO_SRC}
                alt="Four panellists in conversation on a conference stage in front of a large digital screen, with an audience in the foreground"
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1023px) 165vw, 120vw"
                className={styles.heroImg}
              />
            </div>
            {/* Decorative shapes, same geometry as the Engage hero: one box rotated 7°
                holding the white top shape and the blue bottom band (SVG paths,
                stretched with preserveAspectRatio="none"). Desktop only. */}
            <div className={styles.heroShapes} aria-hidden="true">
              <svg
                className={styles.heroShapeTop}
                viewBox="0 0 1509 626"
                preserveAspectRatio="none"
                focusable="false"
              >
                <path d="M1094.44 620.564L1488.76 521.027L1508.4 0.396L0 187.564L1082.13 619.745C1086.04 621.309 1090.35 621.596 1094.44 620.564Z" />
              </svg>
              <svg
                className={styles.heroShapeBand}
                viewBox="0 0 1619 695"
                preserveAspectRatio="none"
                focusable="false"
              >
                <path
                  className={styles.bandFill}
                  d="M1614.93 180.179L1600.96 618.127L101.355 694.321L2.213 393.013L1211.76 2.386C1216.5 0.853 1221.65 1.149 1226.19 3.215L1614.93 180.179Z"
                />
                <path
                  className={styles.bandAccent}
                  d="M0.619 386.118L2.208 393.013L1219.13 0.003Z"
                />
                <path
                  className={styles.bandEdge}
                  d="M0 382.048L0.804 386.475L1219.15 0Z"
                />
              </svg>
            </div>

            <div className={`${styles.container} ${styles.heroInner}`}>
              <div className={styles.heroMain}>
                <h1 id="hero-title" className={styles.heroTitle}>
                  {HERO.h1a} <span>{HERO.h1b}</span>
                </h1>
                <div className={styles.heroActions}>
                  <a
                    href="#meet"
                    className={styles.ticket}
                    data-track="hero_cta_click"
                    data-track-label="hero_ticket"
                  >
                    {/* Engage hover: the row slides right, a second arrow enters on the left */}
                    <span className={styles.ticketTrack}>
                      <span className={styles.arrowBox} aria-hidden="true">
                        <ArrowIcon />
                      </span>
                      <span className={styles.ticketCard}>
                        <span className={styles.ticketBody}>
                          <span className={styles.ticketTitle}>MHES 2026</span>
                          <span className={styles.ticketMeta}>
                            2–3 Dec 2026 · Stall 30
                          </span>
                        </span>
                        <span className={styles.ticketLabel}>
                          Book a meeting
                        </span>
                      </span>
                      <span className={styles.arrowBox}>
                        <ArrowIcon />
                      </span>
                    </span>
                  </a>
                </div>
              </div>

              {/* On the white shape: tagline over countdown | summit logo */}
              <div className={styles.heroAside}>
                <p className={styles.heroTagline}>{keepHyphens(HERO.sub)}</p>
                <Countdown startIso={EVENT_START_ISO} endIso={EVENT_END_ISO} />
                <Image
                  src={SUMMIT_LOGO_SRC}
                  alt="Maharashtra Higher Education Summit 2026, 2–3 December 2026"
                  width={521}
                  height={359}
                  loading="eager"
                  sizes="(min-width: 1024px) 19vw, 280px"
                  className={styles.heroLogo}
                />
              </div>
            </div>

            <div className={styles.heroBand} aria-hidden="true">
              <span>Stall 30</span>
            </div>
          </div>

          <div className={styles.ticker} aria-hidden="true">
            <div className={styles.tickerTrack}>
              {[0, 1].map((k) => (
                <ul key={k}>
                  {[...TICKER, ...TICKER].map((t, i) => (
                    <li key={`${t}-${i}`}>{t}</li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </section>

        {/* 1b ─ Event info strip (original brief: Date · Venue · Stall · Contact + calendar/directions) */}
        <section className={styles.infoStrip} aria-label="Event details">
          <div className={`${styles.container} ${styles.infoBar}`}>
            <dl className={styles.infoGrid}>
              <div>
                <dt>Date</dt>
                <dd>{EVENT.dates}</dd>
              </div>
              <div>
                <dt>Venue</dt>
                <dd>{EVENT.venue}</dd>
              </div>
              <div>
                <dt>Stall</dt>
                <dd className={styles.stallNo}>{EVENT.stall}</dd>
              </div>
              <div>
                <dt>Contact</dt>
                <dd>
                  {CONTACT.name}, {CONTACT.role}
                </dd>
              </div>
            </dl>
            <div className={styles.infoLinks}>
              <a href={ICS_HREF} download className={styles.textLink}>
                Add to Calendar <span aria-hidden="true">↗</span>
              </a>
              <a
                href={MAPS_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.textLink}
              >
                Get Directions <span aria-hidden="true">↗</span>
                <span className={styles.srOnly}>
                  {" "}
                  (opens Google Maps in a new tab)
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* 2 ─ Who We Are with floating cards */}
        <section className={styles.floatSection} aria-labelledby="who-title">
          <div className={`${styles.container} ${styles.floatStage}`}>
            <div className={styles.floatCopy} data-reveal>
              <p className={styles.eyebrow}>Who We Are</p>
              <h2 id="who-title" className={`${styles.h2} ${styles.whoTitle}`}>
                {WHO_WE_ARE.heading.map((line) => (
                  <span key={line} className={styles.whoLine}>
                    {line}
                  </span>
                ))}
              </h2>
              <p className={styles.floatSub}>{NEP_LINE}</p>
              <p className={styles.floatBody}>{WHO_WE_ARE.body}</p>
            </div>
            <ul className={styles.floatCards} aria-label="SFJ at a glance">
              {FLOAT_CARDS.map((c, i) => (
                <li
                  key={c.title}
                  className={styles.floatSlot}
                  data-slot={i + 1}
                  data-speed={c.speed}
                >
                  <div
                    className={styles.floatCard}
                    data-tone={c.tone}
                    data-photo={c.photo ? "" : undefined}
                    data-reveal
                    style={css({ "--rot": c.rot, "--d": `${i * 0.6}s` })}
                  >
                    {/* the photo fills the 4:3 card; the card's text sits on it */}
                    {c.photo && (
                      <div className={styles.floatMedia}>
                        <Image
                          src={c.photo}
                          alt={c.alt ?? ""}
                          fill
                          sizes="(min-width: 1200px) 260px, (min-width: 900px) 31vw, (min-width: 560px) 46vw, 82vw"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <span className={styles.floatKicker}>
                      {keepHyphens(c.kicker)}
                    </span>
                    {c.big && (
                      <span className={styles.floatBig}>
                        {keepHyphens(c.big)}
                      </span>
                    )}
                    <span className={styles.floatTitle}>
                      {keepHyphens(c.title)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3 ─ What We Do · ECAP pathway as stacked cards (Engage "Day 1/2/3" pattern) */}
        <section
          className={styles.section}
          aria-labelledby="ecap-title"
          id="pathway"
        >
          <div className={styles.container}>
            <div className={styles.sectionHead} data-reveal>
              <p className={styles.eyebrow}>What We Do</p>
              <h2 id="ecap-title" className={styles.h2}>
                Educate → Certify →{" "}
                <span className={styles.accentText}>
                  Apprenticeship → Placement
                </span>
              </h2>
            </div>
            <ol className={styles.stack}>
              {ECAP_CARDS.map((c, i) => (
                <li
                  key={c.step}
                  className={styles.stackCard}
                  data-tone={c.tone}
                  data-stack-card
                  style={css({ "--i": i })}
                >
                  <div className={styles.stackText}>
                    <p className={styles.stackStep}>
                      Step {i + 1} · {c.step}
                    </p>
                    <h3 className={styles.stackTitle}>{c.title}</h3>
                    <p className={styles.stackBody}>{c.body}</p>
                    {c.extra && (
                      <p className={styles.stackExtra}>
                        <strong>{c.extra.title}:</strong> {c.extra.body}
                      </p>
                    )}
                    <a
                      href={c.cta.href}
                      className={styles.splitBtn}
                      data-track={
                        c.cta.href === "#meet" ? "hero_cta_click" : undefined
                      }
                      data-track-label={`ecap_${c.step.toLowerCase()}`}
                    >
                      <span className={styles.splitLabel}>{c.cta.label}</span>
                      <span className={styles.arrowBox}>
                        <ArrowIcon />
                      </span>
                    </a>
                  </div>
                  <div className={styles.stackPanel}>
                    <span className={styles.stackNum} aria-hidden="true">
                      0{i + 1}
                    </span>
                    {/* photo frame (Engage "Day" card shape); a placeholder until
                        ECAP_CARDS[n].image is set in content.ts */}
                    <div
                      className={styles.stackMedia}
                      data-has-image={c.image ? "" : undefined}
                    >
                      {c.image && (
                        <Image
                          src={c.image}
                          alt=""
                          fill
                          sizes="(min-width: 960px) 50vw, 100vw"
                          loading="lazy"
                          className={styles.stackImg}
                          style={
                            c.imagePosition
                              ? css({ "--img-pos": c.imagePosition })
                              : undefined
                          }
                        />
                      )}
                    </div>
                    {!c.image && (
                      <span
                        className={styles.stackMediaHint}
                        aria-hidden="true"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          width="28"
                          height="28"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect x="3" y="4" width="18" height="16" rx="2.5" />
                          <circle cx="8.5" cy="9.5" r="1.8" />
                          <path d="M21 16l-5.2-5.2a1.5 1.5 0 0 0-2.1 0L6 18.5" />
                        </svg>
                        <span>Photo · 1200 × 900</span>
                      </span>
                    )}
                    <p className={styles.stackPanelLabel}>{c.panelLabel}</p>
                    <ul className={styles.stackChips}>
                      {c.chips.map((chip) => (
                        <li key={chip}>{chip}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 4 ─ Maharashtra Talent Map 2026 (Engage stats pattern) */}
        <section
          className={`${styles.section} ${styles.sectionLine}`}
          aria-labelledby="map-title"
          id="talent-map"
        >
          <div className={styles.container}>
            <div className={styles.sectionHead} data-reveal>
              <p className={styles.eyebrow}>{TALENT_MAP.eyebrow}</p>
              <h2 id="map-title" className={styles.display}>
                Five regions.{" "}
                <span className={styles.accentText}>One talent pipeline.</span>
              </h2>
              <p className={styles.bodyLg}>{TALENT_MAP.intro}</p>
            </div>

            <dl className={styles.stats} data-reveal>
              {TALENT_MAP.stats.map((s) => (
                <div key={s.label}>
                  <dt className={styles.statLabel}>{s.label}</dt>
                  <dd>
                    <CountUp value={s.value} className={styles.statValue} />
                  </dd>
                </div>
              ))}
            </dl>

            <RegionTabs
              idPrefix="talent"
              label="Maharashtra regions"
              section="talent_map"
              showMap
              tabs={REGIONS.map((r) => ({ id: r.id, name: r.name }))}
              panels={REGIONS.map((r) => (
                <article key={r.id} className={styles.regionPanel}>
                  <h3 className={styles.h3Lg}>{r.name}</h3>
                  <p className={styles.cities}>{r.cities}</p>
                  <p className={styles.focus}>{r.focus}</p>
                  <div className={styles.regionCols}>
                    <div>
                      <h4 className={styles.miniHead}>Key employers</h4>
                      <p>{r.employers}</p>
                    </div>
                    <div>
                      <h4 className={styles.miniHead}>
                        Job roles we certify for
                      </h4>
                      <ul className={styles.roleList}>
                        {r.roles.map((role) => (
                          <li key={role}>{role}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            />

            <p className={styles.closingLine} data-reveal>
              {TALENT_MAP.closing}
            </p>
            <p className={styles.footnote}>{TALENT_MAP.sources}</p>
          </div>
        </section>

        {/* 4b ─ OPTIONAL: Engage "image + Why Attend / Experience / Takeaways" (hidden until WHY_VISIT has copy) */}
        {WHY_VISIT.length > 0 && (
          <section
            className={`${styles.section} ${styles.sectionLine}`}
            aria-labelledby="visit-title"
          >
            <h2 id="visit-title" className={styles.srOnly}>
              Why visit Stall 30
            </h2>
            <div className={`${styles.container} ${styles.whyVisit}`}>
              <div className={styles.whyVisitMedia} data-reveal>
                {WHY_VISIT_PHOTO ? (
                  <Image
                    src={WHY_VISIT_PHOTO}
                    alt=""
                    fill
                    sizes="(min-width: 960px) 40vw, 100vw"
                    loading="lazy"
                    className={styles.stackImg}
                  />
                ) : (
                  <div className={styles.whyVisitFallback}>
                    <span>Stall {EVENT.stall}</span>
                    <span>Hotel Sahara Star · {EVENT.dates}</span>
                  </div>
                )}
              </div>
              <div className={styles.whyVisitText}>
                {WHY_VISIT.map((w) => (
                  <div key={w.heading} data-reveal>
                    <h3 className={styles.whyVisitHead}>{w.heading}</h3>
                    <p>{w.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 5 ─ Why SFJ + fanned value cards (Engage "Why Attend" pattern) */}
        <section className={styles.section} aria-labelledby="why-title">
          <div className={styles.container}>
            <div className={styles.whyHead} data-reveal>
              <div>
                <p className={styles.eyebrow}>
                  The value we bring to your institution
                </p>
                <h2 id="why-title" className={styles.display}>
                  Why SFJ
                </h2>
              </div>
              <figure className={styles.whyQuote}>
                <blockquote>
                  <p>&ldquo;{QUOTE}&rdquo;</p>
                </blockquote>
                <figcaption>SFJ Business Solutions</figcaption>
              </figure>
            </div>
            <div className={styles.fanWrap}>
              <ol className={styles.fan} data-reveal>
                {VALUE.map((v, i) => (
                  <li
                    key={v.title}
                    className={styles.fanCard}
                    data-tone={FAN_STYLE[i].tone}
                    style={css({
                      "--rot": FAN_STYLE[i].rot,
                      "--y": FAN_STYLE[i].y,
                      "--i": i,
                    })}
                  >
                    <span className={styles.fanNum} aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className={styles.fanTitle}>{v.title}</h3>
                    <p className={styles.fanBody}>{v.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 6 ─ Every Department. AI-Ready. */}
        <section
          className={`${styles.section} ${styles.sectionLine}`}
          aria-labelledby="dept-title"
          id="departments"
        >
          <div className={styles.container}>
            <div className={styles.sectionHead} data-reveal>
              <p className={styles.eyebrow}>{DEPT_SECTION.eyebrow}</p>
              <h2 id="dept-title" className={styles.display}>
                Every Department.{" "}
                <span className={styles.accentText}>AI-Ready.</span>
              </h2>
              <p className={styles.bodyLg}>{DEPT_SECTION.intro}</p>
            </div>

            <DeptFilter filters={DEPT_FILTERS}>
              {DEPARTMENTS.map((d) => (
                <article
                  key={d.name}
                  className={styles.deptCard}
                  data-tags={d.tags.join(" ")}
                >
                  <h3 className={styles.deptName}>{d.name}</h3>
                  <p className={styles.deptRoles}>{d.roles}</p>
                  <dl className={styles.deptMeta}>
                    <div>
                      <dt>Regions</dt>
                      <dd>{d.regions}</dd>
                    </div>
                    <div>
                      <dt>Certification path</dt>
                      <dd className={styles.certPath}>{d.path}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </DeptFilter>

            <div className={styles.ctaBand} data-reveal>
              <p>{DEPT_SECTION.cta}</p>
              <a
                href="#meet"
                className={`${styles.splitBtn} ${styles.splitOnDark}`}
                data-track="hero_cta_click"
                data-track-label="dept_band"
              >
                <span className={styles.splitLabel}>Book a meeting</span>
                <span className={styles.arrowBox}>
                  <ArrowIcon />
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* 7 ─ 100 Employers */}
        <section
          className={`${styles.section} ${styles.sectionLine}`}
          aria-labelledby="emp-title"
          id="employers"
        >
          <div className={styles.container}>
            <div className={styles.sectionHead} data-reveal>
              <p className={styles.eyebrow}>{EMPLOYER_SECTION.eyebrow}</p>
              <h2 id="emp-title" className={styles.display}>
                {EMPLOYER_SECTION.heading}{" "}
                <span className={styles.accentText}>
                  {EMPLOYER_SECTION.headingAccent}
                </span>
              </h2>
              <p className={styles.bodyLg}>{EMPLOYER_SECTION.intro}</p>
            </div>

            <RegionTabs
              idPrefix="employers"
              label="Employer map by region"
              section="employer_matrix"
              tabs={REGIONS.map((r) => ({ id: r.id, name: r.name }))}
              panels={REGIONS.map((r) => (
                <div key={r.id}>
                  <p className={styles.cities}>{r.matrixCities}</p>
                  <div className={styles.matrix}>
                    {r.industries.map((ind) => (
                      <div key={ind.name} className={styles.matrixCol}>
                        <h3 className={styles.miniHead}>{ind.name}</h3>
                        <ul>
                          {ind.employers.map((e) => (
                            <li key={e}>{e}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            />
            <p className={styles.footnote}>{EMPLOYER_SECTION.footnote}</p>
          </div>
        </section>

        {/* 8 ─ Talent migration + Funding */}
        <section
          className={styles.section}
          aria-label="Talent migration and funding facilitation"
        >
          <div className={`${styles.container} ${styles.twoCol}`}>
            <article className={styles.panelDark} data-reveal>
              <p className={styles.eyebrowLight}>Talent migration</p>
              <h2 className={styles.h2Sm}>{MIGRATION.heading}</h2>
              <p className={styles.bigStat}>{MIGRATION.stat}</p>
              <p>{MIGRATION.statText}</p>
              <p>{MIGRATION.marathwada}</p>
              <p>{MIGRATION.close}</p>
              <p className={styles.panelSource}>
                Sources: company, MIDC, NICDC and press reports (2025–26); Lok
                Sabha USQ 1507 (Feb 2026).
              </p>
            </article>
            <article className={styles.panelLight} data-reveal>
              <p className={styles.eyebrow}>Funding</p>
              <h2 className={styles.h2Sm}>{FUNDING.heading}</h2>
              <p>{FUNDING.lead}</p>
              <ul className={styles.schemeList}>
                {FUNDING.schemes.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <p className={styles.disclaimer} role="note">
                {FUNDING.disclaimer}
              </p>
            </article>
          </div>
        </section>

        {/* 8b ─ OPTIONAL: testimonials carousel (hidden until TESTIMONIALS has real, approved quotes) */}
        {TESTIMONIALS.length > 0 && (
          <section
            className={`${styles.section} ${styles.sectionLine}`}
            aria-labelledby="testi-title"
          >
            <div className={styles.container}>
              <div className={styles.sectionHead} data-reveal>
                <p className={styles.eyebrow}>Testimonials</p>
                <h2 id="testi-title" className={styles.h2}>
                  From the campuses we work with.
                </h2>
              </div>
              <ul
                className={styles.testiTrack}
                aria-label="Testimonials, scroll sideways for more"
              >
                {TESTIMONIALS.map((t, i) => (
                  <li
                    key={t.name + i}
                    className={styles.testiCard}
                    data-tone={["navy", "tint", "ink"][i % 3]}
                  >
                    <blockquote>
                      <p>&ldquo;{t.quote}&rdquo;</p>
                    </blockquote>
                    <div className={styles.testiWho}>
                      {t.photo && (
                        <Image
                          src={t.photo}
                          alt=""
                          width={56}
                          height={56}
                          className={styles.avatar}
                          loading="lazy"
                        />
                      )}
                      <p>
                        <strong>{t.name}</strong>
                        <span>
                          {t.role}, {t.institution}
                        </span>
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* 9 ─ Meet us / Book a meeting (Engage "Register" block) */}
        <section id="meet" className={styles.meet} aria-labelledby="meet-title">
          <div className={styles.container}>
            <div className={styles.meetHead}>
              <p className={styles.eyebrowLight}>Book a meeting</p>
              <h2 id="meet-title" className={styles.h2Light}>
                Meet us @ Stall 30
                <span className={styles.h2Sub}>
                  <span className={styles.srOnly}> · </span>Hotel Sahara Star ·
                  2–3 Dec 2026
                </span>
              </h2>
            </div>
            {/* <h3 className={styles.topicsLead}>
              What would you like to discuss?
            </h3> */}
            {/* <TopicRows topics={TOPICS} formEnabled={FORM_ENABLED} contactEmail={CONTACT.email} /> */}
          </div>
          <div
            className={`${styles.container} ${styles.meetGrid}`}
            data-solo={FORM_ENABLED ? undefined : ""}
          >
            <div className={styles.meetIntro}>
              <p className={styles.meetLead}>
                {FORM_ENABLED
                  ? "Tell us when you'd like to drop by and what you'd like to discuss. We'll reserve time with the team."
                  : "Call, email or WhatsApp us with the day you'd like to drop by and what you'd like to discuss. We'll reserve time with the team."}
              </p>

              <div className={styles.contactCard}>
                <div className={styles.contactWho}>
                  {CONTACT_PHOTO ? (
                    <Image
                      src={CONTACT_PHOTO}
                      alt={CONTACT.name}
                      width={64}
                      height={64}
                      className={styles.avatar}
                      loading="lazy"
                    />
                  ) : (
                    <span className={styles.avatarFallback} aria-hidden="true">
                      NS
                    </span>
                  )}
                  <div>
                    <p className={styles.contactName}>{CONTACT.name}</p>
                    <p className={styles.contactRole}>{CONTACT.role}</p>
                  </div>
                </div>
                <ul className={styles.contactLinks}>
                  <li>
                    <a href={`tel:${CONTACT.phoneTel}`}>
                      <span className={styles.contactKey}>Call</span>{" "}
                      {CONTACT.phoneDisplay}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Meeting at MHES 2026, Stall 30")}`}
                    >
                      <span className={styles.contactKey}>Email</span>{" "}
                      {CONTACT.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={CONTACT.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track="whatsapp_click"
                      data-track-label="contact_card"
                    >
                      <span className={styles.contactKey}>WhatsApp</span>{" "}
                      Message Nitin
                      <span className={styles.srOnly}>
                        {" "}
                        (opens in a new tab)
                      </span>
                    </a>
                  </li>
                </ul>
                <div className={styles.qr}>
                  <img
                    src={QR_SRC}
                    alt="QR code linking to sfjbs.com/events"
                    width={120}
                    height={120}
                    loading="lazy"
                    decoding="async"
                  />
                  <p>Scan to open this page on your phone.</p>
                </div>
              </div>
            </div>

            {/* PENDING: registration form, off until FORM_ENABLED is set (see content.ts). */}
            {FORM_ENABLED && (
              <div className={styles.formCard} id="meeting-form">
                <MeetingForm />
              </div>
            )}
          </div>
        </section>

        {/* 10 ─ Location (Engage pattern) */}
        <section className={styles.location} aria-labelledby="loc-title">
          <div className={`${styles.container} ${styles.locGrid}`}>
            <p className={styles.locLabel}>Location</p>
            <div className={styles.locMain}>
              <h2 id="loc-title" className={styles.locVenue}>
                {EVENT.venue}
              </h2>
              <dl className={styles.locMeta}>
                <div>
                  <dt>Dates</dt>
                  <dd>{EVENT.dates}</dd>
                </div>
                <div>
                  <dt>Stall</dt>
                  <dd className={styles.stallNo}>{EVENT.stall}</dd>
                </div>
                <div>
                  <dt>Contact</dt>
                  <dd>
                    {CONTACT.name}, {CONTACT.role}
                  </dd>
                </div>
              </dl>
              <div className={styles.infoLinks}>
                <a href={ICS_HREF} download className={styles.textLink}>
                  Add to Calendar <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={MAPS_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.textLink}
                >
                  Get Directions <span aria-hidden="true">↗</span>
                  <span className={styles.srOnly}>
                    {" "}
                    (opens Google Maps in a new tab)
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* No page footer: the site's own footer follows. Only this page's
          sources & disclaimers line stays (it backs the stats and employer lists). */}
      <aside
        className={`${styles.container} ${styles.sourcesBlock}`}
        aria-label="Sources and disclaimers"
      >
        <SourcesLine />
      </aside>
      <Enhancements rootId={ROOT_ID} />
    </div>
  );
}
