/**
 * Brand Center — every file path, link and text value lives here.
 *
 * Drop the real files into `public/brand/…` using the exact names below and
 * the page picks them up automatically: previews fall back to a striped
 * placeholder until the image exists, so nothing breaks in the meantime.
 *
 * Paths are built with `asset()` on purpose. `scripts/check-site.mjs` (runs on
 * `prebuild`) fails the build for any literal "/….png" that is not in
 * public/. Once all files are in place you may switch these to literals if
 * you want the check to guard them.
 *
 * Expected folder layout (public/brand/):
 *
 *   brand-kit/sfj-brand-kit.zip
 *
 *   logos/<logo>.{svg,png,pdf}     (the PNG doubles as the on-page preview)
 *        sfj-mark-colour, sfj-mark-white, sfj-mark-white-yellow,
 *        sfj-full-colour, sfj-full-white, sfj-full-white-yellow,
 *        sfj-horizontal-colour, sfj-horizontal-white,
 *        sfj-icon, sfj-full-black
 *   logos/pairs/<pair>.zip
 *        sfj-mark-pair-1, sfj-mark-pair-2, sfj-full-pair-1, sfj-full-pair-2,
 *        sfj-horizontal, sfj-icon-black
 *   logos/sfj-white-logos.zip                       (quick download)
 *
 *   social/profile/sfj-profile-1024.{svg,png}, social/profile/sfj-profile.zip
 *   social/covers/linkedin-company-1128x191.png
 *   social/covers/youtube-2560x1440.png
 *   social/covers/x-1500x500.png, social/covers/facebook-851x315.png
 *   social/profile-mockup.png                       ("How it looks together")
 *   social/sfj-social-kit.zip                       (profile + all covers)
 *
 *   templates/sfj-ppt-master-deck.pptx
 *   templates/ppt-master-deck-preview.png
 *
 *   co-branding/partner-lockup.png
 */

export const BRAND_BASE = "/brand";
export const asset = (p: string) => `${BRAND_BASE}/${p}`;

/** Panel backgrounds used behind logo previews. */
export type PanelBg = "white" | "mist" | "navy" | "deep";

// ── Meta ──────────────────────────────────────────────────────────────────
export const BRAND_META = {
  lastUpdated: "[DATE]",
  version: "v1.0",
  brandEmail: "brand@sfjbs.com", // TODO: confirm brand team inbox
  approver: "[NAME / EMAIL]",
  fullKit: asset("brand-kit/sfj-brand-kit.zip"),
};

export const logoPng = (logo: string) => asset(`logos/${logo}.png`);
export const logoFile = (logo: string, ext: string) => asset(`logos/${logo}.${ext}`);
export const pairZip = (pair: string) => asset(`logos/pairs/${pair}.zip`);

/**
 * Logos hidden from the page for now: the stacked versions, with
 * "Business Solutions" set underneath "SFJ". The files stay in public/brand,
 * only the page stops showing them. Empty this list to bring them back.
 */
export const HIDDEN_LOGOS = new Set<string>([
  "sfj-full-colour",
  "sfj-full-white",
  "sfj-full-white-yellow",
  "sfj-full-black",
]);
const isShown = (logo?: string) => !logo || !HIDDEN_LOGOS.has(logo);

export const BRAND_LOGO = logoPng("sfj-horizontal-colour");
export const BRAND_LOGO_WHITE = logoPng("sfj-horizontal-white");

export const NAV_LINKS = [
  { href: "#logo", label: "Logo" },
  { href: "#colours", label: "Colours" },
  { href: "#social", label: "Social Media Kit" },
  { href: "#co-branding", label: "Co-branding" },
];

// ── 01 Quick downloads ────────────────────────────────────────────────────
export type QuickItem = {
  title: string;
  preview: string;
  bg: PanelBg;
  placeholder: string;
  /** the logo this card shows, if any — used to hide it via HIDDEN_LOGOS */
  logo?: string;
  /** one button per format / file */
  files: { label: string; href: string }[];
  /** the bundle behind the main button */
  download: { label: string; href: string };
};

const formatFiles = (base: string, exts: string[]) =>
  exts.map((ext) => ({ label: ext.toUpperCase(), href: asset(`${base}.${ext}`) }));

const ALL_QUICK_DOWNLOADS: QuickItem[] = [
  {
    title: "SFJ logo pair (colour + white)",
    preview: logoPng("sfj-mark-colour"),
    bg: "white",
    placeholder: "SFJ LOGO",
    files: formatFiles("logos/sfj-mark-colour", ["svg", "png", "pdf"]),
    download: { label: "Download pair (ZIP)", href: pairZip("sfj-mark-pair-1") },
  },
  {
    title: "Full logo pair (colour + white)",
    preview: logoPng("sfj-full-colour"),
    bg: "white",
    placeholder: "FULL LOGO",
    logo: "sfj-full-colour",
    files: formatFiles("logos/sfj-full-colour", ["svg", "png", "pdf"]),
    download: { label: "Download pair (ZIP)", href: pairZip("sfj-full-pair-1") },
  },
  {
    title: "White logo for dark backgrounds",
    preview: logoPng("sfj-full-white"),
    bg: "navy",
    placeholder: "WHITE LOGO",
    logo: "sfj-full-white",
    files: formatFiles("logos/sfj-full-white", ["svg", "png"]),
    download: { label: "Download all (ZIP)", href: asset("logos/sfj-white-logos.zip") },
  },
  {
    title: "Profile picture",
    preview: asset("social/profile/sfj-profile-1024.png"),
    bg: "mist",
    placeholder: "PROFILE",
    files: formatFiles("social/profile/sfj-profile-1024", ["svg", "png"]),
    download: { label: "Download all (ZIP)", href: asset("social/profile/sfj-profile.zip") },
  },
  {
    title: "Social cover banners",
    preview: asset("social/covers/linkedin-company-1128x191.png"),
    bg: "deep",
    placeholder: "COVERS",
    files: [
      { label: "LinkedIn", href: asset("social/covers/linkedin-company-1128x191.png") },
      { label: "YouTube", href: asset("social/covers/youtube-2560x1440.png") },
      { label: "X", href: asset("social/covers/x-1500x500.png") },
      { label: "FB", href: asset("social/covers/facebook-851x315.png") },
    ],
    download: { label: "Download all (ZIP)", href: asset("social/sfj-social-kit.zip") },
  },
  {
    title: "PPT master deck",
    preview: asset("templates/ppt-master-deck-preview.png"),
    bg: "white",
    placeholder: "PPT",
    files: formatFiles("templates/sfj-ppt-master-deck", ["pptx"]),
    download: { label: "Download", href: asset("templates/sfj-ppt-master-deck.pptx") },
  },
];

export const QUICK_DOWNLOADS = ALL_QUICK_DOWNLOADS.filter((q) => isShown(q.logo));

// ── 02 Logos ──────────────────────────────────────────────────────────────
export type LogoPair = {
  key: string;
  title: string;
  usage: string;
  /** preview images (2 or 3) — each gets its own SVG / PNG / PDF buttons */
  panels: { logo: string; bg: PanelBg }[];
};

export const LOGO_FORMATS = ["svg", "png", "pdf"] as const;

const ALL_LOGO_PAIRS: LogoPair[] = [
  {
    key: "sfj-mark-pair-1",
    title: "Pair 1 · SFJ — colour + white",
    usage: "Colour on white; all-white on navy and dark photos",
    panels: [
      { logo: "sfj-mark-colour", bg: "white" },
      { logo: "sfj-mark-white", bg: "navy" },
    ],
  },
  {
    key: "sfj-mark-pair-2",
    title: "Pair 2 · SFJ — white + yellow",
    usage: "For navy and dark backgrounds",
    panels: [
      { logo: "sfj-mark-white-yellow", bg: "navy" },
      { logo: "sfj-mark-white-yellow", bg: "deep" },
    ],
  },
  {
    key: "sfj-full-pair-1",
    title: "Pair 1 · SFJ Business Solutions — colour + white",
    usage: "The default full logo (stacked)",
    panels: [
      { logo: "sfj-full-colour", bg: "white" },
      { logo: "sfj-full-white", bg: "navy" },
    ],
  },
  {
    key: "sfj-full-pair-2",
    title: "Pair 2 · SFJ Business Solutions — white + yellow",
    usage: "For navy and dark backgrounds",
    panels: [
      { logo: "sfj-full-white-yellow", bg: "navy" },
      { logo: "sfj-full-white-yellow", bg: "deep" },
    ],
  },
  {
    key: "sfj-horizontal",
    title: "Horizontal logo",
    usage: "Website header, email signature, thin banners",
    panels: [
      { logo: "sfj-horizontal-colour", bg: "white" },
      { logo: "sfj-horizontal-white", bg: "navy" },
    ],
  },
  {
    key: "sfj-icon-black",
    title: "Icon + black version",
    usage: "Profile pictures and favicon; black for one-colour print",
    panels: [
      { logo: "sfj-icon", bg: "mist" },
      { logo: "sfj-full-black", bg: "white" },
    ],
  },
];

/** Hidden logos drop out of their card; a card left with no logos is hidden. */
export const LOGO_PAIRS = ALL_LOGO_PAIRS.map((pair) => ({
  ...pair,
  panels: pair.panels.filter((p) => isShown(p.logo)),
})).filter((pair) => pair.panels.length > 0);

export const LOGO_USAGE = {
  clearSpaceLogo: logoPng("sfj-mark-colour"),
  clearSpaceRule:
    "Keep a gap equal to the height of the yellow accent on every side.",
  minSizes: [
    { name: "sfj-full-colour", label: "Full logo: 120 px / 30 mm", w: "w-[72px]" },
    { name: "sfj-mark-colour", label: "SFJ mark: 80 px / 20 mm", w: "w-[52px]" },
  ]
    .filter((m) => isShown(m.name))
    .map((m) => ({ ...m, logo: logoPng(m.name) })),
  minSizeNote: "Below this size, use the icon-only logo.",
  backgrounds: [
    { label: "Light background → colour logo", logo: logoPng("sfj-horizontal-colour"), bg: "white" as PanelBg },
    { label: "Navy background → white logo", logo: logoPng("sfj-horizontal-white"), bg: "navy" as PanelBg },
  ],
};

// ── 03 Colours ────────────────────────────────────────────────────────────
export type BrandColour = {
  name: string;
  hex: string;
  rgb: string;
  cmyk: string;
  usage: string;
};

export const BRAND_COLOURS: BrandColour[] = [
  { name: "SFJ Navy", hex: "#002964", rgb: "0, 41, 100", cmyk: "100, 59, 0, 61", usage: "Primary · logo, headings, backgrounds" },
  { name: "SFJ Yellow", hex: "#FDAD02", rgb: "253, 173, 2", cmyk: "0, 32, 99, 1", usage: "Accent · one highlight per layout" },
  { name: "Deep Navy", hex: "#00183D", rgb: "0, 24, 61", cmyk: "100, 61, 0, 76", usage: "Dark backgrounds, footers" },
  { name: "Slate", hex: "#5A6478", rgb: "90, 100, 120", cmyk: "25, 17, 0, 53", usage: "Body text on white" },
  { name: "Mist", hex: "#EEF2F8", rgb: "238, 242, 248", cmyk: "4, 2, 0, 3", usage: "Light backgrounds, cards" },
];

// ── 04 Social media kit ───────────────────────────────────────────────────
export const PLATFORMS = [
  "All",
  "LinkedIn",
  "Instagram",
  "WhatsApp",
  "YouTube",
  "X",
  "Facebook",
] as const;
export type Platform = (typeof PLATFORMS)[number];

export const PROFILE_ASSETS = {
  icon: {
    label: "Profile picture 1024×1024",
    preview: asset("social/profile/sfj-profile-1024.png"),
  },
  covers: [
    {
      label: "LinkedIn company 1128×191 · personal 1584×396",
      placeholder: "LinkedIn cover",
      preview: asset("social/covers/linkedin-company-1128x191.png"),
      platforms: ["LinkedIn"] as Platform[],
      ratio: 1128 / 191,
      grow: 3,
    },
    {
      label: "YouTube 2560×1440",
      placeholder: "YouTube banner",
      preview: asset("social/covers/youtube-2560x1440.png"),
      platforms: ["YouTube"] as Platform[],
      ratio: 16 / 9,
      grow: 2.2,
    },
    {
      label: "X 1500×500 · Facebook 851×315",
      placeholder: "X / Facebook cover",
      preview: asset("social/covers/x-1500x500.png"),
      platforms: ["X", "Facebook"] as Platform[],
      ratio: 3,
      grow: 2.2,
    },
  ],
  mockup: asset("social/profile-mockup.png"),
  mockupText:
    "Profile picture + banner on a profile page. Use the same pair on LinkedIn, X, Facebook and YouTube so SFJ looks the same everywhere.",
  kitZip: asset("social/sfj-social-kit.zip"),
};

/** Post sizes — templates are "coming soon", so these render as placeholders. */
export type PostTemplate = {
  key: string;
  title: string;
  platformsLabel: string;
  platforms: Platform[];
  size: string;
  /** width / height — drives the preview height */
  ratio: number;
};

export const POST_TEMPLATES: PostTemplate[] = [
  { key: "square", title: "Square post", platformsLabel: "LinkedIn · Instagram · Facebook", platforms: ["LinkedIn", "Instagram", "Facebook"], size: "1080×1080", ratio: 1 },
  { key: "portrait", title: "Portrait post", platformsLabel: "Instagram feed", platforms: ["Instagram"], size: "1080×1350", ratio: 1080 / 1350 },
  { key: "story", title: "Story / Status", platformsLabel: "Instagram Story · WhatsApp Status", platforms: ["Instagram", "WhatsApp"], size: "1080×1920", ratio: 1080 / 1920 },
  { key: "landscape", title: "Landscape post", platformsLabel: "LinkedIn link post · X", platforms: ["LinkedIn", "X"], size: "1200×627", ratio: 1200 / 627 },
  { key: "youtube-thumb", title: "YouTube thumbnail", platformsLabel: "YouTube", platforms: ["YouTube"], size: "1280×720", ratio: 1280 / 720 },
];

export const POSTING_RULES: { label: string; value: string }[] = [
  { label: "Logo position", value: "Top-left or footer bar, at least 170 px wide on a 1080 px post" },
  { label: "Hashtags", value: "#SFJBusinessSolutions #SFJBS #SkillingIndia #IndustryReady" },
  { label: "Tone", value: "Confident, simple, outcome-first. No jargon." },
  { label: "Photos", value: "Real trainees, classrooms, events. No random stock." },
  { label: "Approval", value: `Brand team checks before posting: ${BRAND_META.approver}` },
];

export const CAPTION_SAMPLE =
  "[Sample caption for a batch launch. Edit the programme name, date and link before posting.]";

// ── 05 Co-branding ────────────────────────────────────────────────────────
export const CO_BRANDING = {
  lockup: asset("co-branding/partner-lockup.png"),
  lockupRule:
    "Equal height · divider line · SFJ on the left unless the partner leads the programme.",
  partnerRules: [
    { label: "AWS partner marketing guidelines", url: "" },
    { label: "Microsoft partner brand", url: "" },
    { label: "State skill mission logo rules", url: "" },
    { label: "University partner rules", url: "" },
  ],
  aboutShort:
    "SFJ Business Solutions is a Bengaluru-based skilling and workforce transformation company. We build industry-ready talent for enterprises, governments and educational institutions across India through OEM-aligned training, talent services, CSR skilling and state skill-mission programmes.",
  aboutLongNote:
    "Long version (about 100 words) for proposals and press releases: in the brand kit, 07_Co-Branding › ABOUT-SFJ-approved-text.txt",
};
