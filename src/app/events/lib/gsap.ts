"use client";

/**
 * One place that loads GSAP for this page. Every component imports gsap,
 * ScrollTrigger and useGSAP from here, so the plugins are registered exactly
 * once and only in the browser (this module is client-only).
 *
 * Same stack as engage.element451.com: GSAP + ScrollTrigger on normal browser
 * scrolling (no scroll hijacking), plus ScrollToPlugin for eased in-page jumps.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, useGSAP);

gsap.defaults({ ease: "power3.out", duration: 0.9 });
// Mobile browsers resize the viewport when the address bar shows/hides; don't
// recalculate every trigger for that (prevents jumps while scrolling on phones).
ScrollTrigger.config({ ignoreMobileResize: true });

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Eased scroll to an element (honouring its CSS scroll-margin-top, which leaves
 * room for the site's fixed navbar) or to a page Y position. Instant for
 * reduced-motion visitors; stops if the visitor scrolls themselves.
 */
export function smoothScrollTo(target: Element | number, onDone?: () => void) {
  const offset = typeof target === "number" ? 0 : parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  gsap.to(window, {
    duration: prefersReducedMotion() ? 0 : 1.1,
    ease: "power3.inOut",
    scrollTo: { y: target, offsetY: offset, autoKill: true },
    overwrite: "auto",
    onComplete: onDone,
  });
}

export { gsap, ScrollTrigger, useGSAP };
