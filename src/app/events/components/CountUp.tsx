"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "../lib/gsap";

/**
 * Counts a stat up from zero when it scrolls into view (GSAP + ScrollTrigger).
 * The server renders the final value (e.g. "$8.3 bn"), so crawlers and
 * no-JS / reduced-motion visitors always see the real number.
 */
export default function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(value);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;
      const match = value.match(/^([^0-9]*)([0-9][0-9,]*(?:\.[0-9]+)?)(.*)$/);
      if (!match) return;
      // already on screen at load: leave the real number alone
      if (ScrollTrigger.isInViewport(el)) return;

      const [, prefix, numStr, suffix] = match;
      const target = parseFloat(numStr.replace(/,/g, ""));
      const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
      const useGrouping = numStr.includes(",");
      const fmt = (n: number) =>
        prefix +
        n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping }) +
        suffix;

      const counter = { n: 0 };
      setText(fmt(0));
      gsap.to(counter, {
        n: target,
        duration: 1.6,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
        onUpdate: () => setText(fmt(counter.n)),
        onComplete: () => setText(value),
      });
      return () => setText(value);
    },
    { dependencies: [value], scope: ref }
  );

  return (
    <span ref={ref} className={className}>
      {text}
    </span>
  );
}
