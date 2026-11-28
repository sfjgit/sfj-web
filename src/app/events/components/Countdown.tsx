"use client";

import { useEffect, useState } from "react";
import styles from "../mhes.module.css";

type Phase = "before" | "live" | "after";

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    d: Math.floor(s / 86400),
    h: Math.floor((s % 86400) / 3600),
    m: Math.floor((s % 3600) / 60),
    s: s % 60,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Live countdown to the stall opening. The server renders a static date line
 * (no time-dependent markup, so no hydration mismatch); the client fills in
 * the ticking clock after mount.
 */
export default function Countdown({ startIso, endIso }: { startIso: string; endIso: string }) {
  const start = Date.parse(startIso);
  const end = Date.parse(endIso);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);

  if (now === null) {
    return (
      <p className={styles.countdownStatic}>
        Doors open Wed, 2 Dec 2026 · 09:00 IST
      </p>
    );
  }

  const phase: Phase = now < start ? "before" : now < end ? "live" : "after";

  if (phase === "after") {
    return (
      <p className={styles.countdownDone} role="status">
        Thank you for visiting. Let&apos;s continue the conversation.
      </p>
    );
  }

  if (phase === "live") {
    return (
      <p className={styles.countdownDone} role="status">
        <span className={styles.liveDot} aria-hidden="true" /> We&apos;re live at Stall 30 now.
      </p>
    );
  }

  const { d, h, m, s } = parts(start - now);
  const units: [string, string][] = [
    [pad(d), "Days"],
    [pad(h), "Hours"],
    [pad(m), "Minutes"],
    [pad(s), "Seconds"],
  ];

  return (
    <div className={styles.countdown}>
      <p className={styles.countdownLabel} id="countdown-label">
        Doors open in
      </p>
      {/* Visible ticking clock is hidden from screen readers; an accessible summary follows. */}
      <ol className={styles.countdownUnits} aria-hidden="true">
        {units.map(([v, l]) => (
          <li key={l}>
            <span className={styles.countdownValue}>{v}</span>
            <span className={styles.countdownUnit}>{l}</span>
          </li>
        ))}
      </ol>
      <p className={styles.srOnly}>
        {d} days and {h} hours until the stall opens on 2 December 2026 at 09:00 IST.
      </p>
    </div>
  );
}
