/**
 * MHES 2026 event page — content.
 * Every fact, number, employer name and certification path below is taken
 * word for word from SFJ_MHES_2026_Booklet_A4.pdf (pages 1–4).
 * Do not add stats, clients or claims that are not in the booklet.
 */

/* ------------------------------------------------------------------ */
/*  Config — edit these before go-live                                 */
/* ------------------------------------------------------------------ */

export const SITE_URL = "https://www.sfjbs.com";
export const PAGE_PATH = "/events";
export const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
export const ASSET_BASE = "/events/mhes-2026"; // image/file folder in public/, not a page

/** Stall opening time (IST). The countdown targets this moment. */
export const EVENT_START_ISO = "2026-12-02T09:00:00+05:30";
/** Assumed close of day 2. CONFIRM with the organiser and update. */
export const EVENT_END_ISO = "2026-12-03T18:00:00+05:30";

export const ICS_HREF = `${ASSET_BASE}/sfj-mhes-2026.ics`;
export const QR_SRC = `${ASSET_BASE}/qr-mhes-updated-2026.png`;
export const HERO_SRC = `${ASSET_BASE}/Submit2026.jpg`; // 2752×1536 panel-discussion photo (landscape)
/** Summit logo, transparent background (cropped from "Maharashtra Higher Education Summit 2026 - BGR.png"). 521×359 */
export const SUMMIT_LOGO_SRC = `${ASSET_BASE}/mhes-2026-summit-logo.png`;
export const OG_IMAGE = `${ASSET_BASE}/og-mhes-2026.jpg`; // 1200×630
/** Set to e.g. `${ASSET_BASE}/nitin-sapre.jpg` once the headshot is added. */
export const CONTACT_PHOTO: string | null = null;

export const MAPS_HREF =
  "https://www.google.com/maps/dir/?api=1&destination=Hotel+Sahara+Star+Mumbai";

/* ------------------------------------------------------------------ */
/*  Event + contact                                                    */
/* ------------------------------------------------------------------ */

export const EVENT = {
  eyebrow: "MHES 2026 · Mumbai · 2–3 December",
  dates: "2–3 Dec 2026",
  venue: "Hotel Sahara Star, Mumbai",
  stall: "30",
  meetLine: "Meet us @ Stall 30 · Hotel Sahara Star · 2–3 Dec 2026",
};

/**
 * ⚠ PENDING: "Book a meeting" registration form. Switched OFF for now (decision, 28 Nov 2026).
 *
 * All the form code is kept and ready: components/MeetingForm.tsx, the .form* styles in
 * mhes.module.css, and the endpoint src/app/api/mhes-lead/route.ts.
 * While this is false, the form card is not rendered, the Meet-us block shows only the
 * contact card, and the "Discuss this" topic rows open a pre-filled email to CONTACT.email.
 *
 * To switch it ON (ask the project owner before doing this):
 *   1. Agree where leads go (CRM / Google Sheet / email automation) and get a webhook URL
 *      that accepts a JSON POST (see the payload in api/mhes-lead/route.ts).
 *   2. On Vercel (Production), set MHES_LEAD_WEBHOOK_URL, and optionally
 *      MHES_LEAD_WEBHOOK_SECRET (sent as the X-Webhook-Secret header). Without the URL the
 *      endpoint answers 503 in production, so leads would be lost.
 *   3. Set FORM_ENABLED = true, then test a real submission end to end (dev logs the lead
 *      to the console when the URL is unset; production must reach the webhook).
 *   4. Re-check the form's DPDP consent text and the privacy-policy link with the team.
 */
export const FORM_ENABLED = false;

export const CONTACT = {
  name: "Nitin Sapre",
  role: "Director",
  email: "nitin.sapre@sfjbs.com",
  phoneDisplay: "+91 98200 26044",
  phoneTel: "+919820026044",
  whatsapp:
    "https://wa.me/919820026044?text=" +
    encodeURIComponent(
      "Hello Nitin, I'd like to meet the SFJ team at Stall 30, MHES 2026.",
    ),
  web: "www.sfjbs.com",
};

/* ------------------------------------------------------------------ */
/*  Page 1                                                             */
/* ------------------------------------------------------------------ */

export const HERO = {
  h1a: "AI-Ready Campuses.",
  h1b: "Career-Ready Graduates.",
  sub: "Your strategic partner for NEP-aligned AI & Cloud skilling, faculty enablement, global certification and placement.",
};

export const WHO_WE_ARE = {
  /** Shown as exactly these two lines. */
  heading: ["Your campus's partner", "in employability."],
  body: "SFJ Business Solutions is a skilling and workforce transformation company connecting campuses with industry, global certifications and structured placement pathways.",
  badges: [
    "AWS Authorized Training Partner",
    "Microsoft & Oracle Partner",
    "NSDC-empanelled since 2022",
  ],
};

export const NEP_LINE = "Turning NEP intent into measurable student outcomes.";

export const WHAT_WE_DO = [
  {
    title: "AI & Cloud Credit Electives",
    body: "Industry-aligned modules that fit existing programmes in every stream.",
  },
  {
    title: "Faculty AI Enablement",
    body: "50-hour, two-track FDP over 8 weeks, supporting NAAC faculty evidence.",
  },
  {
    title: "Global Certifications",
    body: "AWS, Microsoft and Oracle credentials employers recognise.",
  },
  {
    title: "Apprenticeship & Placement",
    body: "Structured pathways from classroom to real jobs.",
  },
];

export const VALUE = [
  {
    title: "NEP & NAAC Ready",
    body: "Curriculum and faculty evidence aligned to accreditation.",
  },
  {
    title: "Stronger Placements",
    body: "Certified, experienced graduates who are employment-ready.",
  },
  {
    title: "Future-Ready Faculty",
    body: "Faculty equipped to teach and use AI in every discipline.",
  },
  {
    title: "Funding Facilitation",
    body: "Proposal support for AICTE ATAL, UGC Malaviya Mission, PM-USHA and CSR.",
  },
  {
    title: "Every Stream Covered",
    body: "Engineering, Arts & Science, Law, Pharmacy, Agriculture and more.",
  },
  {
    title: "Assured Delivery",
    body: "SLA-backed programmes; learner data hosted in India (DPDP Act, 2023).",
  },
];

export const ECAP = ["Educate", "Certify", "Apprenticeship", "Placement"];

/** Scrolling strip under the hero (booklet facts only). */
export const TICKER = [
  "2–3 Dec 2026",
  "Hotel Sahara Star, Mumbai",
  "Stall 30",
  "MHES 2026",
];

/**
 * Floating cards around "Who We Are". Booklet facts only.
 * speed = parallax rate (higher floats up faster); rot = resting tilt.
 */
export const FLOAT_CARDS: {
  kicker: string;
  big?: string;
  title: string;
  /**
   * Optional photo: fills the card (4:3, under a 5% overlay) with the card's
   * text on it. Landscape, ≥ 960px wide; keep the subject near the centre (the
   * sides are trimmed to 4:3). Use a URL-safe file name (no spaces or "&"):
   * the image optimiser rejects others.
   */
  photo?: string;
  /** Leave empty when the photo only illustrates the card's text (decorative). */
  alt?: string;
  tone: "navy" | "white" | "blue" | "ink" | "tint";
  rot: string;
  speed: number;
}[] = [
  {
    kicker: "Credential",
    title: "AWS Authorized Training Partner",
    photo: `${ASSET_BASE}/cards/aws-training-partner.jpg`,
    tone: "navy",
    rot: "-4deg",
    speed: 0.16,
  },
  {
    kicker: "Credential",
    title: "Microsoft & Oracle Partner",
    photo: `${ASSET_BASE}/cards/microsoft-oracle-partner.jpg`,
    tone: "white",
    rot: "4deg",
    speed: 0.22,
  },
  {
    kicker: "Faculty AI Enablement",
    big: "50-hour",
    title: "two-track FDP over 8 weeks",
    photo: `${ASSET_BASE}/cards/faculty-ai-fdp.jpg`,
    tone: "blue",
    rot: "4deg",
    speed: 0.24,
  },
  {
    kicker: "Certification path",
    big: "AI-900 → PL-300",
    title: "A global certification path for each department",
    photo: `${ASSET_BASE}/cards/ai900-pl300-path.jpg`,
    tone: "ink",
    rot: "-4deg",
    speed: 0.18,
  },
  {
    kicker: "Credential",
    title: "NSDC-empanelled since 2022",
    photo: `${ASSET_BASE}/cards/nsdc-empanelled.jpg`,
    tone: "tint",
    rot: "-4deg",
    speed: 0.2,
  },
  {
    kicker: "Assured delivery",
    big: "DPDP Act, 2023",
    title: "Learner data hosted in India",
    photo: `${ASSET_BASE}/cards/dpdp-data-in-india.jpg`,
    tone: "white",
    rot: "4deg",
    speed: 0.26,
  },
];

/** ECAP pathway as stacked cards: What We Do content mapped onto each step. */
export const ECAP_CARDS: {
  step: string;
  title: string;
  body: string;
  extra?: { title: string; body: string };
  panelLabel: string;
  chips: string[];
  tone: "navy" | "blue" | "ink" | "tint";
  cta: { label: string; href: string };
  /** Optional photo (1200×900, URL-safe file name) for the slanted frame on the
   *  card's right side, as on Engage's day cards. A placeholder shows until set. */
  image?: string;
  /** Optional focus for the photo crop (CSS object-position), e.g. "100% 0%" keeps
   *  its right edge in view. Default "50% 0%" (centre, top). */
  imagePosition?: string;
}[] = [
  {
    step: "Educate",
    title: "AI & Cloud Credit Electives",
    body: "Industry-aligned modules that fit existing programmes in every stream.",
    extra: {
      title: "Faculty AI Enablement",
      body: "50-hour, two-track FDP over 8 weeks, supporting NAAC faculty evidence.",
    },
    panelLabel: "Every stream covered",
    chips: ["Engineering", "Arts & Science", "Law", "Pharmacy", "Agriculture"],
    tone: "navy",
    cta: { label: "Book a meeting", href: "#meet" },
    image: `${ASSET_BASE}/ecap/educate.jpg`,
  },
  {
    step: "Certify",
    title: "Global Certifications",
    body: "AWS, Microsoft and Oracle credentials employers recognise.",
    panelLabel: "Certification paths",
    chips: [
      "AWS ML Engineer",
      "AWS AI Practitioner",
      "AWS SAA",
      "Azure AI-102",
      "AI-900",
      "PL-300",
      "OCI AI Foundations",
    ],
    tone: "blue",
    cta: { label: "Book a meeting", href: "#meet" },
    image: `${ASSET_BASE}/ecap/certify.jpg`,
  },
  {
    step: "Apprenticeship",
    title: "Apprenticeship & Placement",
    body: "Structured pathways from classroom to real jobs.",
    panelLabel: "Job roles we certify for",
    chips: [
      "Cloud & DevOps engineer",
      "Data analyst",
      "AI/ML associate",
      "Automation & PLC engineer",
      "EV & battery technician",
      "Cybersecurity analyst",
    ],
    tone: "ink",
    cta: { label: "Book a meeting", href: "#meet" },
    image: `${ASSET_BASE}/ecap/apprenticeship.jpg`,
  },
  // {
  //   step: "Placement",
  //   title: "Stronger Placements",
  //   body: "Certified, experienced graduates who are employment-ready.",
  //   panelLabel: "Industry × region employer map",
  //   chips: ["100 employers", "Twenty industries", "Five regions"],
  //   tone: "tint",
  //   cta: { label: "Explore the employer map", href: "#employers" },
  //   image: `${ASSET_BASE}/ecap/placement.jpg`,
  //   imagePosition: "100% 0%", // keeps the man on the right fully in the frame
  // },
];

/**
 * "What would you like to discuss?" rows in the Meet block (Engage "pass" rows).
 * `interest` must match a FORM_OPTIONS.interests value: clicking a row ticks
 * that checkbox in the form. Copy is from the booklet.
 */
export const TOPICS = [
  {
    interest: "Credit Electives",
    title: "AI & Cloud Credit Electives",
    body: "Industry-aligned modules that fit existing programmes in every stream.",
  },
  {
    interest: "Faculty FDP",
    title: "Faculty AI Enablement",
    body: "50-hour, two-track FDP over 8 weeks, supporting NAAC faculty evidence.",
  },
  {
    interest: "Certifications",
    title: "Global Certifications",
    body: "AWS, Microsoft and Oracle credentials employers recognise.",
  },
  {
    interest: "Placement",
    title: "Apprenticeship & Placement",
    body: "Structured pathways from classroom to real jobs.",
  },
  {
    interest: "Funding support",
    title: "Funding Facilitation",
    body: "Proposal support for AICTE ATAL, UGC Malaviya Mission, PM-USHA and CSR.",
  },
];

/**
 * OPTIONAL. Engage-style testimonials carousel. The section stays hidden while
 * this is empty. Add only real, approved quotes (with the person's consent).
 */
export const TESTIMONIALS: {
  quote: string;
  name: string;
  role: string;
  institution: string;
  photo?: string; // e.g. `${ASSET_BASE}/testimonials/name.jpg`, square ≥ 240px
}[] = [];

/**
 * OPTIONAL. Engage "image + Why Attend / What You'll Experience / Your
 * Takeaways" block, placed after the Talent Map. Hidden while empty.
 * Needs approved copy (3 short heading + paragraph pairs).
 */
export const WHY_VISIT: { heading: string; body: string }[] = [];
/** Optional photo beside WHY_VISIT (e.g. the SFJ stall or a campus session), 1200×900. */
export const WHY_VISIT_PHOTO: string | null = null;

/** Fanned "value" cards: tone, resting tilt and vertical offset per card. */
export const FAN_STYLE = [
  { tone: "navy", rot: "-7deg", y: "0px" },
  { tone: "tint", rot: "4deg", y: "28px" },
  { tone: "ink", rot: "-3deg", y: "6px" },
  { tone: "blue", rot: "6deg", y: "34px" },
  { tone: "white", rot: "-5deg", y: "4px" },
  { tone: "navy", rot: "3deg", y: "22px" },
] as const;

export const QUOTE =
  "SFJ serves as a strategic partner to higher education institutions, so every graduate is certified, experienced and employment-ready.";

/* ------------------------------------------------------------------ */
/*  Page 2 — Maharashtra Talent Map 2026                               */
/* ------------------------------------------------------------------ */

export const TALENT_MAP = {
  eyebrow: "Maharashtra Talent Map 2026",
  heading: "Five regions. One talent pipeline.",
  intro:
    "Maharashtra's growth industries are hiring for AI, cloud and automation skills. SFJ aligns every certification track to the employers in your region, so your graduates stay close to home and step straight into work.",
  stats: [
    { value: "500+", label: "global capability centres in Pune" },
    { value: "$8.3 bn", label: "AWS expansion of its Mumbai cloud region" },
    { value: "62,405", label: "jobs potential at AURIC, Chh. Sambhajinagar" },
    { value: "400", label: "new GCCs targeted across Maharashtra" },
  ],
  closing:
    "Your campus, connected to these employers through the Educate · Certify · Apprenticeship · Placement pathway.",
  sources:
    "Sources: KPMG–AMCHAM, Pune GCC whitepaper (Jun 2026); AWS and data-centre industry announcements (2026); NICDC and AURIC releases (2025–26); MIHAN and Nashik industry reports (2025–26). Employers listed are regional industry presence, not SFJ clients.",
};

export type RegionId = "mumbai" | "pune" | "nashik" | "marathwada" | "vidarbha";

export type Region = {
  id: RegionId;
  name: string;
  cities: string; // page 2
  focus: string;
  employers: string;
  roles: string[];
  matrixCities: string; // page 4
  industries: { name: string; employers: string[] }[];
};

export const REGIONS: Region[] = [
  {
    id: "mumbai",
    name: "Mumbai & Konkan",
    cities: "MMR · Navi Mumbai · Thane",
    focus: "Hyperscale data centres · Cloud · BFSI & fintech",
    employers: "AWS (Navi Mumbai) · Colt DCS–RMZ · Yotta · CtrlS · STT GDC",
    roles: [
      "Data centre technician",
      "Cloud support associate",
      "NOC & network engineer",
      "Security operations analyst",
    ],
    matrixCities: "MMR · Navi Mumbai · Palghar",
    industries: [
      {
        name: "Financial Services",
        employers: [
          "HDFC Bank",
          "ICICI Bank",
          "State Bank of India",
          "Kotak Mahindra Bank",
          "Axis Bank",
        ],
      },
      {
        name: "High Tech · Data Centres",
        employers: [
          "AWS (Navi Mumbai)",
          "Colt DCS–RMZ",
          "Yotta",
          "CtrlS",
          "STT GDC",
        ],
      },
      {
        name: "Media, Sports & Entertainment",
        employers: [
          "JioStar",
          "Zee Entertainment",
          "Sony Pictures Networks",
          "Yash Raj Films",
          "Netflix India",
        ],
      },
      {
        name: "Travel & Transportation",
        employers: [
          "JNPA",
          "Vadhavan Port (VPPL)",
          "DP World",
          "Adani Airports",
          "Air India",
        ],
      },
    ],
  },
  {
    id: "pune",
    name: "Pune & Western Maharashtra",
    cities: "Pune · Hinjewadi · Kharadi · Chakan",
    focus: "Global capability centres · IT services · ER&D",
    employers: "Accenture GCC · Citi · Eaton · 500+ global capability centres",
    roles: [
      "Cloud & DevOps engineer",
      "Data analyst",
      "AI/ML associate",
      "Full-stack developer",
    ],
    matrixCities: "Pune · Chakan · Hinjewadi · Kharadi",
    industries: [
      {
        name: "Automotive",
        employers: [
          "Tata Motors",
          "Bajaj Auto",
          "Mercedes-Benz India",
          "Mahindra & Mahindra",
          "Force Motors",
        ],
      },
      {
        name: "Industrial Manufacturing",
        employers: [
          "Thermax",
          "Cummins India",
          "Kirloskar",
          "Bharat Forge",
          "Forbes Marshall",
        ],
      },
      {
        name: "Professional Services · GCCs",
        employers: ["Accenture", "Citi", "Eaton", "Barclays", "Deutsche Bank"],
      },
      {
        name: "Life Sciences",
        employers: [
          "Serum Institute of India",
          "Emcure",
          "Lupin Research Park",
          "Gennova Biopharma",
          "Praj Industries",
        ],
      },
    ],
  },
  {
    id: "nashik",
    name: "Nashik & North Maharashtra",
    cities: "Nashik · Sinnar · Igatpuri · Dindori",
    focus: "Aerospace & defence · EV & auto · Semiconductors",
    employers:
      "HAL Nashik · Mahindra & Mahindra (Igatpuri EV) · Epiroc · Pi-Semicon (proposed)",
    roles: [
      "Automation & PLC engineer",
      "Industrial IoT technician",
      "CAD & quality analyst",
      "ERP / MES associate",
    ],
    matrixCities: "Nashik · Satpur · Ambad · Sinnar · Igatpuri",
    industries: [
      {
        name: "Automotive",
        employers: [
          "Mahindra & Mahindra",
          "Bosch",
          "CEAT",
          "Gabriel India",
          "Eaton (valves)",
        ],
      },
      {
        name: "Industrial Manufacturing",
        employers: ["ABB", "Siemens", "Atlas Copco", "CG Power", "Epiroc"],
      },
      {
        name: "Agribusiness & Consumer",
        employers: [
          "Sula Vineyards",
          "Sahyadri Farms",
          "GSK",
          "Hindustan Unilever",
          "Hindustan Coca-Cola",
        ],
      },
      {
        name: "Aerospace, Defence & High Tech",
        employers: [
          "HAL (Ozar)",
          "Currency Note Press",
          "India Security Press",
          "Virtuoso Optoelectronics",
          "Pi-Semicon (proposed)",
        ],
      },
    ],
  },
  {
    id: "marathwada",
    name: "Marathwada",
    cities: "Chh. Sambhajinagar · AURIC · Bidkin DMIC",
    focus: "EV & battery manufacturing · Auto · Chemicals · Pharma",
    employers:
      "Toyota Kirloskar · JSW Green Mobility · Ather Energy · Lubrizol · Piramal Pharma",
    roles: [
      "EV & battery technician",
      "Robotics & automation",
      "Manufacturing data analyst",
      "Supply-chain / ERP associate",
    ],
    matrixCities: "Chh. Sambhajinagar · Waluj · Shendra · Bidkin",
    industries: [
      {
        name: "Automotive · EV",
        employers: [
          "Bajaj Auto",
          "Skoda Auto VW India",
          "Toyota Kirloskar",
          "JSW Green Mobility",
          "Ather Energy",
        ],
      },
      {
        name: "Industrial · Auto Components",
        employers: [
          "Endurance Technologies",
          "Varroc",
          "Siemens",
          "Endress+Hauser",
          "Goodyear",
        ],
      },
      {
        name: "Life Sciences",
        employers: [
          "Wockhardt",
          "Lupin",
          "Glenmark",
          "Ajanta Pharma",
          "Piramal Pharma",
        ],
      },
      {
        name: "Chemicals & Consumer Products",
        employers: [
          "Lubrizol",
          "Carlsberg",
          "Colgate-Palmolive",
          "Can-Pack",
          "Cosmo Films",
        ],
      },
    ],
  },
  {
    id: "vidarbha",
    name: "Nagpur & Vidarbha",
    cities: "Nagpur · MIHAN SEZ",
    focus: "IT services · Business process services · AI",
    employers:
      "TCS · Infosys · HCLTech · Tech Mahindra · Hexaware · GlobalLogic",
    roles: [
      "Application developer",
      "Cloud support engineer",
      "Cybersecurity analyst",
      "IT service desk / ITSM",
    ],
    matrixCities: "Nagpur · MIHAN · Gadchiroli · Chandrapur",
    industries: [
      {
        name: "High Tech · IT Services",
        employers: ["TCS", "Infosys", "HCLTech", "Tech Mahindra", "Hexaware"],
      },
      {
        name: "Aerospace & Defence",
        employers: [
          "Dassault Reliance Aerospace",
          "Solar Industries",
          "Tata Advanced Systems",
          "AAR-Indamer MRO",
          "Reliance Defence",
        ],
      },
      {
        name: "Mining & Mill Products",
        employers: [
          "Lloyds Metals",
          "Tata Steel (planned)",
          "Western Coalfields",
          "MOIL",
          "UltraTech Cement",
        ],
      },
      {
        name: "Utilities & Energy",
        employers: [
          "NTPC (Mouda)",
          "MAHAGENCO (Koradi)",
          "MAHAGENCO (Chandrapur)",
          "Adani Power (Tiroda)",
          "MSEDCL",
        ],
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Page 3 — Every Department. AI-Ready.                               */
/* ------------------------------------------------------------------ */

export const DEPT_FILTERS = [
  { id: "all", label: "All" },
  { id: "engineering", label: "Engineering" },
  { id: "sciences", label: "Sciences" },
  { id: "commerce", label: "Commerce & Management" },
  { id: "law", label: "Law" },
  { id: "arts", label: "Arts & Media" },
  { id: "health", label: "Health" },
  { id: "agriculture", label: "Agriculture" },
] as const;

export type DeptFilterId = (typeof DEPT_FILTERS)[number]["id"];

export const DEPARTMENTS: {
  name: string;
  roles: string;
  regions: string;
  path: string;
  tags: DeptFilterId[];
}[] = [
  {
    name: "Computer Science · IT · AI & DS · BCA/MCA",
    roles: "GenAI / LLM engineer · MLOps engineer · AI infrastructure ops",
    regions: "All 5 regions",
    path: "AWS ML Engineer · Azure AI-102",
    tags: ["engineering"],
  },
  {
    name: "Electronics · E&TC · Electrical",
    roles:
      "GPU infrastructure ops · ADAS vision · Battery analytics · Chip yield",
    regions: "Mumbai · Pune · Nashik · Marathwada",
    path: "AWS ML Engineer · AWS SAA",
    tags: ["engineering"],
  },
  {
    name: "Mechanical · Production · Aeronautical",
    roles: "Predictive maintenance · Smart-factory vision · Steel process AI",
    regions: "Pune · Nashik · Marathwada · Vidarbha",
    path: "AI-900 → Azure AI-102",
    tags: ["engineering"],
  },
  {
    name: "Metallurgy · Mining · Geology",
    roles: "Steel process optimisation · Mine-safety analytics",
    regions: "Vidarbha",
    path: "AWS AI Practitioner → PL-300",
    tags: ["engineering", "sciences"],
  },
  {
    name: "Chemical Engg · Chemistry · Physics",
    roles: "AI process & regulatory analyst · Semiconductor yield",
    regions: "Nashik · Marathwada",
    path: "AI-900 → PL-300",
    tags: ["engineering", "sciences"],
  },
  {
    name: "Pharmacy · Life Sciences · Biotech",
    roles: "Clinical data analyst · AI quality control",
    regions: "Mumbai · Nashik · Marathwada",
    path: "AI-900 → PL-300",
    tags: ["sciences", "health"],
  },
  {
    name: "Agriculture · Horticulture · Agri-Business",
    roles:
      "Precision-agri & drone analyst · Agri-AI advisory · Agri supply chain",
    regions: "Nashik · Marathwada · Vidarbha",
    path: "AWS AI Practitioner",
    tags: ["agriculture"],
  },
  {
    name: "Commerce · BBA · Economics · Statistics",
    roles: "AI fraud & risk analyst · Logistics analytics",
    regions: "Mumbai · Pune",
    path: "AWS AI Practitioner → PL-300",
    tags: ["commerce"],
  },
  {
    name: "Management · MBA (HR, Logistics)",
    roles: "AI-enabled HR analyst · Port-operations analyst",
    regions: "Mumbai · Pune · Vidarbha",
    path: "AI-900 → PL-300",
    tags: ["commerce"],
  },
  {
    name: "Law",
    roles: "AI governance & legal-tech analyst (DPDP Act)",
    regions: "Pune · Mumbai",
    path: "AI-900 · OCI AI Foundations",
    tags: ["law"],
  },
  {
    name: "Mass Media · Fine Arts · Animation",
    roles: "GenAI content & VFX technologist",
    regions: "Mumbai",
    path: "AI-900 → Azure AI-102",
    tags: ["arts"],
  },
  {
    name: "Education · Psychology · English",
    roles: "AI instructional designer · People analytics",
    regions: "Pune · statewide",
    path: "AWS AI Practitioner",
    tags: ["arts"],
  },
  {
    name: "Geography · RS-GIS",
    roles: "Drone & geospatial analyst · Logistics analyst",
    regions: "Nashik · Mumbai",
    path: "AWS AI Practitioner",
    tags: ["sciences", "arts"],
  },
  {
    name: "Medicine · Nursing · Public Health",
    roles: "AI health data analyst · Clinical data analyst",
    regions: "Mumbai · Vidarbha",
    path: "AI-900 → PL-300",
    tags: ["health"],
  },
];

export const DEPT_SECTION = {
  eyebrow: "For Vice-Chancellors & Deans",
  heading: "Every Department. AI-Ready.",
  intro:
    "AI hiring in Maharashtra reaches far beyond engineering. SFJ maps every department to the AI roles employers need, with a global certification path for each.",
  cta: "Start with a 50-hour Faculty AI Enablement Programme, then roll AI credit electives into every department.",
};

/* ------------------------------------------------------------------ */
/*  Page 4 — Employers, migration, funding                             */
/* ------------------------------------------------------------------ */

export const EMPLOYER_SECTION = {
  eyebrow: "Industry × Region Employer Map",
  heading: "100 employers.",
  headingAccent: "Your graduates' next address.",
  intro:
    "Twenty industries, five regions. Each column below is an industry that is digitising with AI and cloud, and the employers already operating in your region.",
  footnote:
    "Industries follow SAP's industry classification. Employers show regional industry presence, not SFJ clients. Sources: company, MIDC, NICDC and press reports (2025–26); Lok Sabha USQ 1507 (Feb 2026).",
};

export const MIGRATION = {
  heading: "Stop exporting your best graduates",
  stat: "~60%",
  statText:
    "of the IT workforce in Pune and Mumbai comes from Vidarbha, according to TCS's Nagpur centre head.",
  marathwada:
    "In Marathwada, local voices call talent the region's biggest export, ahead of cars and cotton.",
  close:
    "With EV, aerospace, steel and GCC investment arriving at home, certified graduates can now build careers in their own region.",
};

export const FUNDING = {
  heading: "Funding facilitation",
  schemes: [
    "AICTE ATAL",
    "UGC Malaviya Mission",
    "PM-USHA (61 units, ₹814.24 cr approved in Maharashtra)",
    "CSR",
    "Institutional FDP budgets",
  ],
  lead: "Eligibility and proposal support across:",
  disclaimer:
    "Funding is subject to scheme eligibility and approval by the funding authority. SFJ does not guarantee grants.",
};

/* ------------------------------------------------------------------ */
/*  Form options                                                       */
/* ------------------------------------------------------------------ */

export const FORM_OPTIONS = {
  designations: [
    "VC",
    "Registrar",
    "Dean",
    "Principal",
    "TPO",
    "Faculty",
    "Other",
  ],
  days: ["Wed, 2 Dec 2026", "Thu, 3 Dec 2026"],
  /** Align with the official stall hours before go-live. */
  slots: [
    "10:00–11:00",
    "11:00–12:00",
    "12:00–13:00",
    "14:00–15:00",
    "15:00–16:00",
    "16:00–17:00",
  ],
  interests: [
    "Credit Electives",
    "Faculty FDP",
    "Certifications",
    "Placement",
    "Funding support",
  ],
};

export const SOURCES_FOOTER =
  "Sources & disclaimers: KPMG–AMCHAM, Pune GCC whitepaper (Jun 2026); AWS and data-centre industry announcements (2026); NICDC and AURIC releases (2025–26); MIHAN and Nashik industry reports (2025–26); company, MIDC, NICDC and press reports (2025–26); Lok Sabha USQ 1507 (Feb 2026). Industries follow SAP's industry classification. Employers listed show regional industry presence and are not SFJ clients. Funding is subject to scheme eligibility and approval by the funding authority; SFJ does not guarantee grants.";
