import { NextResponse } from "next/server";

/**
 * POST /api/mhes-lead — meeting requests from /events.
 *
 * ┌──────────────────────────────────────────────────────────────────────┐
 * │ PLACEHOLDER: set MHES_LEAD_WEBHOOK_URL in Vercel → Settings →        │
 * │ Environment Variables. Any endpoint that accepts a JSON POST works:  │
 * │ Zapier / Make / n8n webhook, Google Apps Script, Formspree, your CRM │
 * │ or an email-sending function. Optional: MHES_LEAD_WEBHOOK_SECRET is   │
 * │ sent as the "X-Webhook-Secret" header.                                │
 * └──────────────────────────────────────────────────────────────────────┘
 *
 * Accepts JSON (fetch from the page) or a regular form POST (no-JS fallback,
 * answered with a 303 redirect back to the page).
 */

const REQUIRED = ["name", "designation", "institution", "city", "email", "mobile", "day", "slot"] as const;
const PAGE = "/events";

type Lead = Record<string, unknown>;

async function readBody(req: Request): Promise<{ lead: Lead; isForm: boolean }> {
  const type = req.headers.get("content-type") ?? "";
  if (type.includes("application/json")) {
    return { lead: (await req.json()) as Lead, isForm: false };
  }
  const fd = await req.formData();
  const lead: Lead = {};
  for (const [k, v] of fd.entries()) {
    if (typeof v !== "string") continue;
    if (k === "interest") lead.interest = [...((lead.interest as string[]) ?? []), v];
    else lead[k] = v;
  }
  lead.consent = lead.consent === "yes";
  return { lead, isForm: true };
}

const clean = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let parsed: { lead: Lead; isForm: boolean };
  try {
    parsed = await readBody(req);
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid body" }, { status: 400 });
  }
  const { lead, isForm } = parsed;
  const done = (ok: boolean, status: number, error?: string) =>
    isForm
      ? NextResponse.redirect(new URL(`${PAGE}?submitted=${ok ? 1 : 0}#meet`, req.url), 303)
      : NextResponse.json(ok ? { ok } : { ok, error }, { status });

  // Honeypot: bots fill the hidden "website" field. Pretend success.
  if (clean(lead.website)) return done(true, 200);

  const missing = REQUIRED.filter((k) => !clean(lead[k]));
  const email = clean(lead.email, 200);
  if (missing.length || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || lead.consent !== true) {
    return done(false, 422, `Missing or invalid: ${[...missing, ...(lead.consent !== true ? ["consent"] : [])].join(", ")}`);
  }

  const payload = {
    source: "sfjbs.com/events",
    event: "MHES 2026 · Stall 30 · Hotel Sahara Star, Mumbai",
    name: clean(lead.name, 120),
    designation: clean(lead.designation, 40),
    institution: clean(lead.institution, 200),
    city: clean(lead.city, 80),
    email,
    mobile: clean(lead.mobile, 20),
    day: clean(lead.day, 40),
    slot: clean(lead.slot, 40),
    interest: Array.isArray(lead.interest) ? lead.interest.map((i) => clean(i, 60)).filter(Boolean) : [],
    message: clean(lead.message, 2000),
    consent: true,
    consentText: "DPDP Act, 2023 consent given via event page form",
    submittedAt: new Date().toISOString(),
    userAgent: req.headers.get("user-agent") ?? "",
  };

  const webhook = process.env.MHES_LEAD_WEBHOOK_URL;
  if (!webhook) {
    // Not configured yet. In development, log and accept so the UI can be tested.
    if (process.env.NODE_ENV !== "production") {
      console.info("[mhes-lead] MHES_LEAD_WEBHOOK_URL not set; lead received:", payload);
      return done(true, 200);
    }
    console.error("[mhes-lead] MHES_LEAD_WEBHOOK_URL is not configured");
    return done(false, 503, "Lead endpoint not configured");
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.MHES_LEAD_WEBHOOK_SECRET ? { "X-Webhook-Secret": process.env.MHES_LEAD_WEBHOOK_SECRET } : {}),
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (err) {
    console.error("[mhes-lead] forward failed", err);
    return done(false, 502, "Could not deliver lead");
  }

  return done(true, 200);
}
