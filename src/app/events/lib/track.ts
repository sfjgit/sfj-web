/**
 * Analytics bridge. Sends each event to every analytics tool that is present:
 *  - Google Tag Manager (window.dataLayer)
 *  - GA4 gtag (window.gtag)
 *  - Vercel Web Analytics (window.va), if loaded
 * Events used on this page:
 *   hero_cta_click · meeting_form_submit · whatsapp_click · region_tab_view
 */
type Params = Record<string, string | number | boolean | undefined>;

// window.dataLayer is already typed by the site (src/lib/analytics.ts); declaring
// it again here with a different type breaks the type check.
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    va?: (event: "event", props: { name: string; data?: Params }) => void;
  }
}

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...params });
    window.gtag?.("event", event, params);
    window.va?.("event", { name: event, data: params });
  } catch {
    /* analytics must never break the page */
  }
}
