"use client";

import styles from "../mhes.module.css";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK, smoothScrollTo } from "../lib/gsap";
import { track } from "../lib/track";

/**
 * Page motion (GSAP + ScrollTrigger) and other progressive enhancements for the
 * server-rendered page. Everything is visible without JavaScript; motion only
 * runs for visitors who haven't asked for reduced motion.
 *
 *  1. Hero entrance, as on engage.element451.com: the shape layer swings into
 *     its 7° tilt, the photo settles, the giant "STALL 30" word rises.
 *  2. Hero photo parallax while the hero scrolls away (desktop).
 *  3. Scroll reveal for [data-reveal] (adds .is-visible, which also starts the
 *     CSS fan-out of the "Why SFJ" cards and the ECAP arrows).
 *  4. Floating cards around "Who we are" drift at different speeds (≥1200px).
 *  5. ECAP stacked cards ease back as the next card slides over (≥960px).
 *  6. Eased in-page jumps for #anchor links (leaves room for the site navbar).
 *  7. Delegated analytics: data-track="event_name" (+ data-track-label).
 *
 * Scrubbed effects use scrub: 0.8 (a short catch-up), which is what makes
 * scroll-linked motion feel smooth on normal browser scrolling.
 */
export default function Enhancements({ rootId }: { rootId: string }) {
  useGSAP(
    () => {
      const root = document.getElementById(rootId);
      if (!root) return;
      const $ = <T extends Element = HTMLElement>(sel: string) => root.querySelector<T>(sel);
      const $$ = <T extends Element = HTMLElement>(sel: string) => Array.from(root.querySelectorAll<T>(sel));
      const hero = $(`.${styles.hero}`);
      const photo = $(`.${styles.heroPhoto}`);
      const shapes = $(`.${styles.heroShapes}`);
      const word = $(`.${styles.heroBand} span`);
      const aside = $(`.${styles.heroAside}`);
      const mm = gsap.matchMedia();

      /* ---- 1. hero entrance (fresh page loads only) --------------------------
         The inline script in page.tsx set data-intro while the HTML was parsing,
         so the hero has been drawn in its "before" pose (CSS). Take that pose
         over inline, drop the attribute, then animate to the final layout. */
      if (root.hasAttribute("data-intro")) {
        // after ~2.3s the CSS fallback is already finishing the pose: just hand over
        if (performance.now() > 2300) root.removeAttribute("data-intro");
        else {
          const desktop = window.matchMedia("(min-width: 1024px)").matches;
          const parts = (desktop ? [shapes, photo, aside, word] : [word]).filter(Boolean) as HTMLElement[];
          // y: 0 stops GSAP also counting the CSS translateY(70%) as a pixel offset
          if (word) gsap.set(word, { y: 0, yPercent: 70 });
          if (desktop) {
            if (shapes) gsap.set(shapes, { rotation: 0 });
            if (photo) gsap.set(photo, { scale: 1.1 });
            if (aside) gsap.set(aside, { opacity: 0, y: 16 });
          }
          root.removeAttribute("data-intro");
          const tl = gsap.timeline({
            delay: 0.1,
            onComplete: () => gsap.set(parts, { clearProps: "transform,opacity" }),
          });
          if (desktop) {
            if (shapes) tl.to(shapes, { rotation: 7, duration: 1.1, ease: "power3.inOut" }, 0);
            if (photo) tl.to(photo, { scale: 1, duration: 1.6, ease: "power2.out" }, 0);
            if (aside) tl.to(aside, { opacity: 1, y: 0, duration: 0.8 }, 0.6);
          }
          if (word) tl.to(word, { yPercent: 0, duration: 1.2 }, 0.15);
        }
      }

      /* ---- all sizes, motion allowed ---------------------------------- */
      mm.add(MOTION_OK, () => {
        root.setAttribute("data-js", ""); // enables the CSS "not yet visible" states

        // 3. reveal: anything already on screen is shown as-is; the rest fades up
        const reveals = $$("[data-reveal]");
        const pending = reveals.filter((el) => !ScrollTrigger.isInViewport(el, 0.1));
        reveals.filter((el) => !pending.includes(el)).forEach((el) => el.classList.add("is-visible"));
        const show = (els: Element[]) => {
          els.forEach((el) => el.classList.add("is-visible"));
          gsap.to(els, { opacity: 1, y: 0, stagger: 0.1, overwrite: true, clearProps: "opacity,transform" });
        };
        // opacity only (not visibility), so hidden content stays reachable by keyboard
        gsap.set(pending, { opacity: 0, y: 32 });
        ScrollTrigger.batch(pending, { start: "top 88%", once: true, onEnter: show });
        // a keyboard user tabbing into a not-yet-revealed block sees it at once
        const onFocus = (e: FocusEvent) => {
          const el = (e.target as Element).closest?.("[data-reveal]");
          if (el && !el.classList.contains("is-visible")) show([el]);
        };
        root.addEventListener("focusin", onFocus);

        return () => {
          root.removeAttribute("data-js");
          root.removeEventListener("focusin", onFocus);
        };
      });

      /* ---- desktop hero (≥1024px) --------------------------------------- */
      mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
        // 2. photo drifts slower than the page as the hero scrolls away
        if (photo && hero) {
          gsap.to(photo, {
            yPercent: 12,
            ease: "none",
            scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.8 },
          });
        }
      });

      /* ---- floating cards (≥1200px) --------------------------------------- */
      mm.add(`${MOTION_OK} and (min-width: 1200px)`, () => {
        // Trigger on the (untransformed) container so the drift doesn't skew the
        // trigger positions. --py is read by .floatSlot's transform in CSS.
        for (const el of $$("[data-speed]")) {
          const box = el.parentElement ?? el;
          const speed = parseFloat(el.dataset.speed || "0");
          // gentle drift: at most about ±70px (speed 0.26), so the cards stay
          // near their place and never leave a big empty band below the section
          const travel = () => speed * 260;
          gsap.fromTo(
            el,
            { "--py": () => `${travel()}px` },
            {
              "--py": () => `${-travel()}px`,
              ease: "none",
              scrollTrigger: { trigger: box, start: "top bottom", end: "bottom top", scrub: 0.8, invalidateOnRefresh: true },
            }
          );
        }
      });

      /* ---- ECAP stacked cards (≥960px) ------------------------------------ */
      mm.add(`${MOTION_OK} and (min-width: 960px)`, () => {
        const cards = $$("[data-stack-card]");
        const stack = cards[0]?.parentElement;
        if (!stack || cards.length < 2) return;
        const gap = () => parseFloat(getComputedStyle(stack).rowGap) || 24;
        // in-flow offset of card k inside the stack (sticky cards can't be measured directly)
        const offset = (k: number) => cards.slice(0, k).reduce((y, c) => y + c.offsetHeight + gap(), 0);
        const stickTop = (k: number) => parseFloat(getComputedStyle(cards[k]).top) || 0;
        cards.slice(0, -1).forEach((card, i) => {
          // while card i+1 travels from the bottom of the screen to its sticky
          // spot, card i eases back
          gsap.to(card, {
            scale: 0.94,
            transformOrigin: "50% 0%",
            ease: "none",
            scrollTrigger: {
              trigger: stack,
              start: () => `top+=${offset(i + 1)} bottom`,
              end: () => `top+=${offset(i + 1)} top+=${stickTop(i + 1)}`,
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          });
        });
      });

      /* ---- 6. eased in-page anchor jumps ---------------------------------- */
      const onClick = (ev: MouseEvent) => {
        const el = (ev.target as Element | null)?.closest<HTMLElement>("[data-track]");
        if (el) track(el.dataset.track!, { label: el.dataset.trackLabel, page: "mhes-2026" });

        const link = (ev.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
        if (!link || ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
        const id = decodeURIComponent(link.hash.slice(1));
        const target = id ? document.getElementById(id) : null;
        if (!target) return;
        ev.preventDefault();
        history.pushState(null, "", `#${id}`);
        smoothScrollTo(target, () => {
          // move keyboard focus to the destination as a native jump would
          if (!target.matches("a, button, input, select, textarea, [tabindex]")) target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
        });
      };
      root.addEventListener("click", onClick);

      /* ---- keep trigger positions right when the layout changes ------------ */
      // (web fonts arriving, department filters, form messages, region tabs…)
      let t = 0;
      const ro = new ResizeObserver(() => {
        clearTimeout(t);
        t = window.setTimeout(() => ScrollTrigger.refresh(), 150);
      });
      ro.observe(root);
      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      return () => {
        root.removeEventListener("click", onClick);
        ro.disconnect();
        clearTimeout(t);
      };
    },
    { dependencies: [rootId] }
  );

  return null;
}
