"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "../mhes.module.css";

/**
 * Filter chips for the department grid. Cards are server-rendered children
 * carrying data-tags="engineering sciences"; this component only toggles
 * their `hidden` attribute, so every card stays in the HTML for crawlers.
 */
export default function DeptFilter({
  filters,
  children,
}: {
  filters: readonly { id: string; label: string }[];
  children: ReactNode;
}) {
  const [active, setActive] = useState("all");
  const [count, setCount] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll<HTMLElement>("[data-tags]");
    if (!cards) return;
    let shown = 0;
    cards.forEach((c) => {
      const show = active === "all" || (c.dataset.tags ?? "").split(" ").includes(active);
      c.hidden = !show;
      if (show) shown++;
    });
    setCount(shown);
  }, [active]);

  return (
    <div>
      <div role="group" aria-label="Filter departments by stream" className={styles.chips}>
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            className={styles.chip}
            aria-pressed={active === f.id}
            onClick={() => setActive(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <p className={styles.srOnly} role="status" aria-live="polite">
        {count !== null ? `${count} department groups shown` : ""}
      </p>
      <div ref={gridRef} className={styles.deptGrid}>
        {children}
      </div>
    </div>
  );
}
