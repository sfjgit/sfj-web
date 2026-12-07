"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { PanelBg } from "./brandAssets";

const BG: Record<PanelBg, string> = {
  white: "border-gray-200 bg-white",
  mist: "border-[#dfe5ef] bg-[#EEF2F8]",
  navy: "border-[#002964] bg-[#002964]",
  deep: "border-[#00183D] bg-[#00183D]",
};

/**
 * Shows the asset preview if the file exists in public/, otherwise a striped
 * placeholder with a label — so the page looks finished before the real
 * files are uploaded.
 */
export default function AssetPreview({
  src,
  alt,
  label,
  className,
  bg = "white",
  fit = "contain",
  style,
}: {
  src?: string;
  alt: string;
  label?: string;
  className?: string;
  bg?: PanelBg;
  fit?: "contain" | "cover";
  style?: React.CSSProperties;
}) {
  const [failed, setFailed] = useState(!src);
  const imgRef = useRef<HTMLImageElement>(null);
  const dark = bg === "navy" || bg === "deep";

  // onError can fire before React hydrates and attaches the handler; catch
  // that case by inspecting the already-settled image.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-md border",
        failed && !dark ? "border-gray-200 bg-gray-50" : BG[bg],
        className,
      )}
      style={style}
    >
      {failed ? (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              backgroundImage: dark
                ? "repeating-linear-gradient(45deg, rgba(255,255,255,0.07) 0 6px, transparent 6px 14px)"
                : "repeating-linear-gradient(45deg, rgba(0,0,0,0.05) 0 6px, transparent 6px 14px)",
            }}
          />
          {label && (
            <span
              className={cn(
                "relative px-2 text-center text-[11px] font-medium",
                dark ? "text-white/80" : "text-gray-500",
              )}
            >
              {label}
            </span>
          )}
          <span className="sr-only">{alt}</span>
        </>
      ) : (
        // Plain <img> so a missing file can fall back to the placeholder.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={cn(
            "h-full w-full",
            fit === "cover" ? "object-cover" : "object-contain p-[12%]",
          )}
        />
      )}
    </div>
  );
}
