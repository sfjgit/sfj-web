"use client";

import React, { useMemo, useState } from "react";
import { ChevronRight, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import AssetPreview from "./AssetPreview";
import {
  BRAND_COLOURS,
  BRAND_LOGO,
  BRAND_LOGO_WHITE,
  BRAND_META,
  CAPTION_SAMPLE,
  CO_BRANDING,
  LOGO_FORMATS,
  LOGO_PAIRS,
  LOGO_USAGE,
  NAV_LINKS,
  PLATFORMS,
  POSTING_RULES,
  POST_TEMPLATES,
  PROFILE_ASSETS,
  QUICK_DOWNLOADS,
  logoFile,
  logoPng,
  pairZip,
  type Platform,
} from "./brandAssets";

// ── shared styles ──────────────────────────────────────────────────────────

const NAVY = "#002964";
const card = "rounded-lg border border-gray-200 bg-white";
const btnOutline =
  "inline-flex items-center justify-center gap-1.5 rounded-md border border-gray-300 bg-white px-3 py-1.5 text-xs font-medium text-gray-800 transition-colors hover:border-[#002964] hover:text-[#002964]";
const btnPrimary =
  "inline-flex items-center justify-center rounded-md bg-[#002964] font-semibold text-white transition-colors hover:bg-[#00183D]";
const chip =
  "inline-flex items-center rounded-md border border-gray-300 bg-white px-2.5 py-1 text-[10px] font-medium text-gray-700 transition-colors hover:border-[#002964] hover:text-[#002964]";

function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-6">
      <p
        className="text-[11px] font-semibold uppercase tracking-wider"
        style={{ color: NAVY }}
      >
        {index} · {eyebrow}
      </p>
      <h2 className="mt-1 text-2xl font-semibold text-gray-900 sm:text-[28px]">
        {title}
      </h2>
      {description && (
        <p className="mt-1 text-sm text-gray-600">{description}</p>
      )}
    </div>
  );
}

function CopyButton({
  text,
  label,
  className,
}: {
  text: string;
  label: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard blocked — nothing to do */
    }
  };

  return (
    <button type="button" onClick={onCopy} className={cn(btnOutline, className)}>
      {copied ? "Copied!" : label}
    </button>
  );
}

function DownloadLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a href={href} download className={cn(btnOutline, className)}>
      {children}
    </a>
  );
}

function ExternalOrPending({
  url,
  children,
  className,
}: {
  url: string;
  children: React.ReactNode;
  className?: string;
}) {
  if (!url) {
    return (
      <span aria-disabled="true" title="Link coming soon" className={cn(className, "cursor-not-allowed")}>
        {children}
      </span>
    );
  }
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

// ── search index ───────────────────────────────────────────────────────────

type SearchEntry = { title: string; meta: string; section: string };

const SEARCH_INDEX: SearchEntry[] = [
  ...QUICK_DOWNLOADS.map((q) => ({
    title: q.title,
    meta: q.files.map((f) => f.label).join(" · "),
    section: "#quick",
  })),
  ...LOGO_PAIRS.map((l) => ({ title: l.title, meta: l.usage, section: "#logo" })),
  { title: "Clear space & minimum size", meta: "Logo rules", section: "#logo" },
  { title: "Which logo on which background", meta: "Logo rules", section: "#logo" },
  ...BRAND_COLOURS.map((c) => ({ title: `${c.name} colour`, meta: `${c.hex} · ${c.usage}`, section: "#colours" })),
  { title: "Profile picture & cover banners", meta: "LinkedIn · YouTube · X · Facebook", section: "#social" },
  ...POST_TEMPLATES.map((t) => ({ title: t.title, meta: `${t.size} · ${t.platformsLabel}`, section: "#social" })),
  { title: "Posting rules & hashtags", meta: "Social", section: "#social" },
  { title: "Caption bank", meta: "Social", section: "#social" },
  { title: "Partner lockup", meta: "Co-branding", section: "#co-branding" },
  { title: "About SFJ approved text", meta: "Co-branding", section: "#co-branding" },
];

// ── page ───────────────────────────────────────────────────────────────────

export default function BrandCenter() {
  const [query, setQuery] = useState("");
  const [platform, setPlatform] = useState<Platform>("All");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return SEARCH_INDEX.filter((e) =>
      `${e.title} ${e.meta}`.toLowerCase().includes(q),
    ).slice(0, 8);
  }, [query]);

  const matchesPlatform = (list: Platform[]) =>
    platform === "All" || list.includes(platform);

  const visibleTemplates = POST_TEMPLATES.filter((t) => matchesPlatform(t.platforms));
  const visibleCovers = PROFILE_ASSETS.covers.filter((c) => matchesPlatform(c.platforms));

  const jumpTo = (section: string) => {
    document.querySelector(section)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (results[0]) jumpTo(results[0].section);
  };

  return (
    <main className="min-h-screen bg-[#f4f4f2] pt-28 sm:pt-32">
      {/* ── Brand center sub-navigation ─────────────────────────────── */}
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-4">
          <AssetPreview
            src={BRAND_LOGO}
            alt="SFJ Business Solutions logo"
            label="SFJ LOGO"
            className="h-10 w-36 shrink-0 border-0 [&_img]:p-0"
          />
          <nav aria-label="Brand center sections" className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-xs underline underline-offset-2 hover:opacity-80"
                style={{ color: NAVY }}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href={BRAND_META.fullKit}
            download
            className={cn(btnPrimary, "ml-auto px-4 py-2.5 text-xs")}
          >
            Download full brand kit (ZIP)
          </a>
        </div>
      </div>

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <p
            className="text-[11px] font-semibold uppercase tracking-wider"
            style={{ color: NAVY }}
          >
            SFJ Business Solutions · Brand Center
          </p>
          <h1 className="mt-2 text-3xl font-bold leading-tight text-gray-900 sm:text-[40px]">
            Everything you need to use the SFJ brand
          </h1>
          <p className="mt-3 max-w-xl text-sm text-gray-600 sm:text-base">
            Logos, social media templates, documents and usage rules. Free to
            download for SFJ teams, trainers and partners. No login needed.
          </p>

          <form onSubmit={onSearch} className="relative mt-6 flex max-w-xl gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search: logo, LinkedIn post, certificate, PPT..."
                aria-label="Search brand assets"
                className="w-full rounded-md border border-gray-300 py-2.5 pl-9 pr-3 text-sm focus:border-[#002964] focus:outline-none focus:ring-2 focus:ring-[#002964]/20"
              />
              {query.trim() && (
                <ul className="absolute left-0 right-0 top-full z-20 mt-1 max-h-72 overflow-auto rounded-md border border-gray-200 bg-white py-1 shadow-lg">
                  {results.length === 0 ? (
                    <li className="px-3 py-2 text-xs text-gray-500">
                      No match. Email the brand team at {BRAND_META.brandEmail}.
                    </li>
                  ) : (
                    results.map((r) => (
                      <li key={`${r.section}-${r.title}`}>
                        <button
                          type="button"
                          onClick={() => {
                            jumpTo(r.section);
                            setQuery("");
                          }}
                          className="flex w-full items-center justify-between gap-3 px-3 py-2 text-left hover:bg-gray-50"
                        >
                          <span>
                            <span className="block text-sm text-gray-900">{r.title}</span>
                            <span className="block text-[11px] text-gray-500">{r.meta}</span>
                          </span>
                          <ChevronRight className="h-4 w-4 text-gray-400" />
                        </button>
                      </li>
                    ))
                  )}
                </ul>
              )}
            </div>
            <button type="submit" className={cn(btnPrimary, "px-5 text-sm")}>
              Search
            </button>
          </form>

          <p className="mt-3 text-[11px] text-gray-500">
            Last updated: {BRAND_META.lastUpdated} · Version [{BRAND_META.version}] · See
            what&apos;s new
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-16 px-4 py-14">
        {/* ── 01 Quick downloads ───────────────────────────────────────── */}
        <section id="quick" className="scroll-mt-32">
          <SectionHeading index="01" eyebrow="Quick downloads" title="Most requested" />
          {/* Columns follow the number of cards, so hiding some never leaves gaps. */}
          <div
            className={cn(
              "grid grid-cols-2 gap-4",
              QUICK_DOWNLOADS.length >= 6
                ? "sm:grid-cols-3 lg:grid-cols-6"
                : QUICK_DOWNLOADS.length === 5
                  ? "sm:grid-cols-3 lg:grid-cols-5"
                  : "lg:grid-cols-4",
            )}
          >
            {QUICK_DOWNLOADS.map((item) => (
              <div key={item.title} className={cn(card, "flex flex-col p-3")}>
                <AssetPreview
                  src={item.preview}
                  alt={item.title}
                  label={item.placeholder}
                  bg={item.bg}
                  className="aspect-[4/3] w-full"
                />
                <p className="mt-3 text-xs font-medium leading-snug text-gray-900">
                  {item.title}
                </p>
                <div className="mt-auto pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {item.files.map((f) => (
                      <a key={f.label} href={f.href} download className={chip}>
                        {f.label}
                      </a>
                    ))}
                  </div>
                  <DownloadLink href={item.download.href} className="mt-2.5 w-full text-[11px]">
                    {item.download.label}
                  </DownloadLink>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── 02 Logo ──────────────────────────────────────────────────── */}
        <section id="logo" className="scroll-mt-32">
          <SectionHeading
            index="02"
            eyebrow="Logo"
            title="Logo versions"
            description="Logos come in pairs. Every file is available as SVG (web, any size), transparent PNG (posts, PPT, Word) and PDF (print)."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LOGO_PAIRS.map((pair) => (
              <div key={pair.key} className={cn(card, "flex flex-col p-3")}>
                {/* Each image gets its own SVG / PNG / PDF buttons. */}
                <div
                  className="grid gap-2"
                  style={{ gridTemplateColumns: `repeat(${Math.max(2, pair.panels.length)}, minmax(0, 1fr))` }}
                >
                  {pair.panels.map((panel, i) => (
                    <div key={i}>
                      <AssetPreview
                        src={logoPng(panel.logo)}
                        alt={`${pair.title} — preview ${i + 1}`}
                        label={panel.logo}
                        bg={panel.bg}
                        className="aspect-[4/3]"
                      />
                      <div className="mt-1.5 flex flex-wrap justify-center gap-1">
                        {LOGO_FORMATS.map((ext) => (
                          <a
                            key={ext}
                            href={logoFile(panel.logo, ext)}
                            download
                            aria-label={`Download ${panel.logo} as ${ext.toUpperCase()}`}
                            className={cn(chip, "px-1.5 py-0.5 text-[9px]")}
                          >
                            {ext.toUpperCase()}
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs font-medium leading-snug text-gray-900">
                  {pair.title}
                </p>
                <p className="mt-1 text-[11px] text-gray-500">{pair.usage}</p>
                <div className="mt-auto pt-3">
                  <DownloadLink href={pairZip(pair.key)} className="w-full text-[11px]">
                    Download pair (ZIP)
                  </DownloadLink>
                </div>
              </div>
            ))}
          </div>

          {/* Rules */}
          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            <div className={cn(card, "p-4")}>
              <h3 className="text-sm font-medium text-gray-900">Clear space</h3>
              <div className="mt-3 rounded-md border border-dashed p-2" style={{ borderColor: NAVY }}>
                <AssetPreview
                  src={LOGO_USAGE.clearSpaceLogo}
                  alt="Logo clear space example"
                  label="SFJ"
                  className="h-16 border-0"
                />
              </div>
              <p className="mt-2 text-[11px] text-gray-500">{LOGO_USAGE.clearSpaceRule}</p>
            </div>

            <div className={cn(card, "p-4")}>
              <h3 className="text-sm font-medium text-gray-900">Minimum size</h3>
              <div className="mt-3 flex flex-wrap items-end gap-6">
                {LOGO_USAGE.minSizes.map((m) => (
                  <div key={m.label}>
                    <AssetPreview
                      src={m.logo}
                      alt={m.label}
                      label="LOGO"
                      className={cn("h-7 border-0 [&_img]:p-0", m.w)}
                    />
                    <p className="mt-1 text-[10px] text-gray-600">{m.label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-2 text-[11px] text-gray-500">{LOGO_USAGE.minSizeNote}</p>
            </div>

            <div className={cn(card, "p-4")}>
              <h3 className="text-sm font-medium text-gray-900">
                Which logo on which background
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {LOGO_USAGE.backgrounds.map((b) => (
                  <AssetPreview
                    key={b.label}
                    src={b.logo}
                    alt={b.label}
                    label={b.label}
                    bg={b.bg}
                    className="h-16"
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 03 Colours ────────────────────────────────────────────────── */}
        <section id="colours" className="scroll-mt-32">
          <SectionHeading index="03" eyebrow="Colours" title="Brand colours" />

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {BRAND_COLOURS.map((c) => (
              <div key={c.name} className={cn(card, "flex flex-col overflow-hidden")}>
                <div className="h-20 border-b border-gray-200" style={{ backgroundColor: c.hex }} />
                <div className="flex flex-1 flex-col p-3">
                  <p className="text-xs font-semibold text-gray-900">{c.name}</p>
                  <p className="mt-0.5 text-[11px] text-gray-600">
                    HEX {c.hex} · RGB {c.rgb}
                  </p>
                  <p className="text-[11px] text-gray-600">CMYK {c.cmyk}</p>
                  <p className="mt-0.5 text-[11px] text-gray-500">{c.usage}</p>
                  <div className="mt-auto pt-3">
                    <CopyButton text={c.hex} label="Copy HEX" className="w-full" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── 04 Social media kit ───────────────────────────────────────── */}
        <section id="social" className="scroll-mt-32">
          <SectionHeading
            index="04"
            eyebrow="Social media kit"
            title="Social media kit"
            description="Profile pictures, cover banners and post sizes for every platform. Post templates are coming soon."
          />

          <div role="tablist" aria-label="Platform" className="mb-5 flex flex-wrap gap-2">
            {PLATFORMS.map((p) => (
              <button
                key={p}
                type="button"
                role="tab"
                aria-selected={platform === p}
                onClick={() => setPlatform(p)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-xs font-medium transition-colors",
                  platform === p
                    ? "border-gray-900 bg-gray-900 text-white"
                    : "border-gray-300 bg-white text-gray-700 hover:border-gray-400",
                )}
              >
                {p}
              </button>
            ))}
          </div>

          {/* Profile & cover */}
          <div className={cn(card, "p-4")}>
            <h3 className="text-sm font-medium text-gray-900">Profile &amp; cover assets</h3>
            <div className="mt-3 flex flex-wrap items-end gap-4">
              <div className="shrink-0">
                <AssetPreview
                  src={PROFILE_ASSETS.icon.preview}
                  alt="SFJ profile picture"
                  label="Profile"
                  bg="deep"
                  fit="cover"
                  className="h-24 w-24 rounded-full"
                />
                <p className="mt-1.5 text-[10px] text-gray-600">{PROFILE_ASSETS.icon.label}</p>
              </div>
              {visibleCovers.map((c) => (
                <div
                  key={c.label}
                  className="min-w-[180px]"
                  style={{ flexGrow: c.grow, flexBasis: 0 }}
                >
                  <AssetPreview
                    src={c.preview}
                    alt={c.placeholder}
                    label={c.placeholder}
                    bg="deep"
                    fit="cover"
                    className="w-full"
                    style={{ aspectRatio: c.ratio }}
                  />
                  <p className="mt-1.5 text-[10px] text-gray-600">{c.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 grid items-center gap-5 sm:grid-cols-[minmax(0,240px)_1fr]">
              <AssetPreview
                src={PROFILE_ASSETS.mockup}
                alt="SFJ profile page mockup with profile picture and banner"
                label="Profile mockup"
                bg="navy"
                fit="cover"
                className="aspect-[4/5] w-full"
              />
              <div>
                <h4 className="text-sm font-medium text-gray-900">How it looks together</h4>
                <p className="mt-1 text-xs text-gray-600">{PROFILE_ASSETS.mockupText}</p>
                <DownloadLink href={PROFILE_ASSETS.kitZip} className="mt-3 text-[11px]">
                  Download all (ZIP)
                </DownloadLink>
              </div>
            </div>
          </div>

          {/* Post sizes (templates coming soon) */}
          <div className="mt-4 flex flex-wrap items-end gap-4">
            {visibleTemplates.length === 0 && (
              <p className="text-sm text-gray-500">No post sizes for {platform}.</p>
            )}
            {visibleTemplates.map((t) => (
              <div key={t.key} className={cn(card, "w-[calc(50%-0.5rem)] p-3 sm:w-[160px]")}>
                <AssetPreview
                  alt={`${t.title} ${t.size}`}
                  label={t.size}
                  className="w-full"
                  style={{ aspectRatio: t.ratio }}
                />
                <p className="mt-3 text-xs font-medium text-gray-900">{t.title}</p>
                <p className="text-[10px] text-gray-500">{t.platformsLabel}</p>
              </div>
            ))}
          </div>

          {/* Rules + captions */}
          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            <div className={cn(card, "p-4")}>
              <h3 className="text-sm font-medium text-gray-900">Posting rules</h3>
              <dl className="mt-3 space-y-2">
                {POSTING_RULES.map((r) => (
                  <div key={r.label} className="grid grid-cols-[92px_1fr] gap-3 text-[11px]">
                    <dt className="font-semibold text-gray-900">{r.label}</dt>
                    <dd className="text-gray-600">{r.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className={cn(card, "self-start p-4")}>
              <h3 className="text-sm font-medium text-gray-900">Caption bank</h3>
              <p className="mt-3 rounded-md bg-gray-100 p-3 text-[11px] text-gray-700">
                {CAPTION_SAMPLE}
              </p>
              <CopyButton text={CAPTION_SAMPLE} label="Copy caption" className="mt-3 text-[11px]" />
            </div>
          </div>
        </section>

        {/* ── 05 Co-branding ────────────────────────────────────────────── */}
        <section id="co-branding" className="scroll-mt-32">
          <SectionHeading
            index="05"
            eyebrow="Co-branding"
            title="SFJ with partners"
            description="How SFJ sits next to OEM, university and government logos. Always follow each partner's own brand rules too."
          />
          <div className="grid gap-4 lg:grid-cols-3">
            <div className={cn(card, "p-4")}>
              <h3 className="text-sm font-medium text-gray-900">Lockup</h3>
              {/* The lockup image already holds the SFJ logo, divider and
                  partner slot, so it is shown on its own. */}
              <AssetPreview
                src={CO_BRANDING.lockup}
                alt="SFJ logo beside a partner logo, separated by a divider line"
                label="SFJ LOGO  |  PARTNER LOGO"
                className="mt-3 aspect-[4/1] w-full [&_img]:p-0"
              />
              <p className="mt-3 text-[11px] text-gray-500">{CO_BRANDING.lockupRule}</p>
            </div>

            <div className={cn(card, "p-4")}>
              <h3 className="text-sm font-medium text-gray-900">Partner brand rules</h3>
              <ul className="mt-3 space-y-1.5">
                {CO_BRANDING.partnerRules.map((r) => (
                  <li key={r.label}>
                    <ExternalOrPending
                      url={r.url}
                      className="text-xs underline underline-offset-2 hover:opacity-80"
                    >
                      <span style={{ color: "#1d4ed8" }}>{r.label} →</span>
                    </ExternalOrPending>
                  </li>
                ))}
              </ul>
            </div>

            <div className={cn(card, "p-4")}>
              <h3 className="text-sm font-medium text-gray-900">About SFJ (approved text)</h3>
              <p className="mt-3 rounded-md bg-gray-100 p-2.5 text-[11px] leading-relaxed text-gray-700">
                {CO_BRANDING.aboutShort}
              </p>
              <p className="mt-2 rounded-md bg-gray-100 p-2.5 text-[11px] leading-relaxed text-gray-700">
                {CO_BRANDING.aboutLongNote}
              </p>
              <CopyButton text={CO_BRANDING.aboutShort} label="Copy text" className="mt-3 text-[11px]" />
            </div>
          </div>
        </section>
      </div>

      {/* ── Brand center footer strip ─────────────────────────────────── */}
      <div className="bg-[#1f1f1f]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-[11px] text-gray-300 sm:flex-row">
          <AssetPreview
            src={BRAND_LOGO_WHITE}
            alt="SFJ Business Solutions white logo"
            label="SFJ WHITE LOGO"
            bg="deep"
            className="h-10 w-36 border-0 bg-transparent [&_img]:p-0"
          />
          <p>
            Brand team:{" "}
            <a href={`mailto:${BRAND_META.brandEmail}`} className="underline hover:text-white">
              {BRAND_META.brandEmail}
            </a>{" "}
            · Version log: {BRAND_META.version} {BRAND_META.lastUpdated}
          </p>
          <p>© SFJ Business Solutions Pvt. Ltd.</p>
        </div>
      </div>
    </main>
  );
}
