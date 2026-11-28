"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import styles from "../mhes.module.css";
import { track } from "../lib/track";
import { MAP_CITIES, MAP_REGIONS, MAP_VIEWBOX } from "../lib/maharashtraMap";

type Tab = { id: string; name: string };

/**
 * Map of Maharashtra drawn from real district boundaries (Census 2011, 36
 * districts), grouped into the five booklet regions; see lib/maharashtraMap.ts.
 * Purely a pointer shortcut: the tab list is the accessible control, so the
 * SVG is aria-hidden.
 */
const REGION_LABEL: Record<string, { lines: string[]; x?: number; y?: number; city: string }> = {
  // the coastal strip is too thin for a label: it sits in the Arabian Sea
  mumbai: { lines: ["Mumbai &", "Konkan"], x: 36, y: 262, city: "Mumbai" },
  pune: { lines: ["Pune"], city: "Pune" },
  nashik: { lines: ["Nashik"], city: "Nashik" },
  marathwada: { lines: ["Marathwada"], city: "Chh. Sambhajinagar" },
  vidarbha: { lines: ["Vidarbha"], city: "Nagpur" },
};

export default function RegionTabs({
  idPrefix,
  label,
  tabs,
  panels,
  showMap = false,
  section,
}: {
  idPrefix: string;
  label: string;
  tabs: Tab[];
  panels: ReactNode[];
  showMap?: boolean;
  section: string;
}) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number, focus = false) => {
    if (i === active) return;
    setActive(i);
    if (focus) tabRefs.current[i]?.focus();
    track("region_tab_view", { region: tabs[i].id, section });
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = tabs.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = i === last ? 0 : i + 1;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = i === 0 ? last : i - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next !== null) {
      e.preventDefault();
      select(next, true);
    }
  };

  const tabList = (
    <div role="tablist" aria-label={label} className={styles.tabList}>
      {tabs.map((t, i) => (
        <button
          key={t.id}
          ref={(el) => {
            tabRefs.current[i] = el;
          }}
          type="button"
          role="tab"
          id={`${idPrefix}-tab-${t.id}`}
          aria-selected={i === active}
          aria-controls={`${idPrefix}-panel-${t.id}`}
          tabIndex={i === active ? 0 : -1}
          className={styles.tab}
          onClick={() => select(i)}
          onKeyDown={(e) => onKeyDown(e, i)}
        >
          {t.name}
        </button>
      ))}
    </div>
  );

  const panelEls = tabs.map((t, i) => (
    <div
      key={t.id}
      role="tabpanel"
      id={`${idPrefix}-panel-${t.id}`}
      aria-labelledby={`${idPrefix}-tab-${t.id}`}
      hidden={i !== active}
      tabIndex={0}
      className={styles.tabPanel}
    >
      {panels[i]}
    </div>
  ));

  if (!showMap) {
    return (
      <div className={styles.tabs}>
        {tabList}
        {panelEls}
      </div>
    );
  }

  return (
    <div className={styles.tabs}>
      {tabList}
      <div className={styles.mapLayout}>
        <figure className={styles.mapFigure}>
          <svg viewBox={MAP_VIEWBOX} className={styles.mapSvg} aria-hidden="true" focusable="false">
            <text className={styles.mapSea} x={16} y={392} transform="rotate(-90 16 392)">
              Arabian Sea
            </text>
            {/* regions (district shapes) */}
            {tabs.map((t, i) => {
              const r = MAP_REGIONS[t.id];
              if (!r) return null;
              return (
                <g
                  key={t.id}
                  className={styles.mapRegion}
                  data-region={t.id}
                  data-active={i === active || undefined}
                  onClick={() => select(i)}
                >
                  {r.districts.map((d) => (
                    <path key={d.name} d={d.d} />
                  ))}
                </g>
              );
            })}
            {/* labels + hub cities on top, so neighbouring shapes never cover them */}
            {tabs.map((t, i) => {
              const r = MAP_REGIONS[t.id];
              const l = REGION_LABEL[t.id];
              if (!r || !l) return null;
              const on = i === active;
              const city = MAP_CITIES.find((c) => c.name === l.city);
              const x = l.x ?? r.cx;
              const y = l.y ?? r.cy;
              return (
                <g key={t.id} className={styles.mapLabel} data-active={on || undefined} data-sea={l.x !== undefined || undefined}>
                  {l.x !== undefined && city && <line x1={x + 30} y1={y - 6} x2={city.x + 14} y2={y - 6} />}
                  <text x={x} y={y - (l.lines.length - 1) * 8} textAnchor="middle">
                    {l.lines.map((line, k) => (
                      <tspan key={line} x={x} dy={k ? 15 : 0}>
                        {line}
                      </tspan>
                    ))}
                  </text>
                  {city && (
                    <g className={styles.mapCity}>
                      <circle cx={city.x} cy={city.y} r={on ? 4 : 3} />
                      {/* name pill only when it adds information (not "Pune" on Pune) */}
                      {on && !l.lines.join(" ").includes(city.name) && (
                        <>
                          <rect x={city.x + 8} y={city.y - 9} width={city.name.length * 6.1 + 14} height={18} rx={9} />
                          <text x={city.x + 15} y={city.y + 4}>
                            {city.name}
                          </text>
                        </>
                      )}
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
          <figcaption className={styles.mapCaption}>Maharashtra by region (district boundaries, Census 2011). Select a region.</figcaption>
        </figure>
        <div>{panelEls}</div>
      </div>
    </div>
  );
}
