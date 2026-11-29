import type { ReactNode } from "react";

/**
 * Route-scoped fix for `position: sticky`.
 *
 * src/app/globals.css sets `html, body { overflow-x: hidden }` to stop stray
 * wide elements scrolling the page sideways on mobile. Any `overflow-x` other
 * than `visible` makes `overflow-y` compute to `auto`, which turns html/body
 * into a scroll container — and `position: sticky` then resolves against that
 * container instead of the viewport, so it silently stops working.
 *
 * The ECAP "Day" cards on this page are sticky (mhes.module.css, >=960px): each
 * card pins under the navbar while the next one slides over it. With the global
 * rule in place they just scrolled past and the stacking effect was lost.
 *
 * `overflow-x: clip` clips exactly like `hidden` but does NOT create a scroll
 * container, so sideways scrolling is still prevented and sticky works again.
 *
 * Deliberately scoped to this route rather than fixed in globals.css: 13 other
 * components across the site also use `position: sticky` and are broken by the
 * same rule, so changing it globally would alter those pages too. That is worth
 * doing, but as its own reviewed change.
 */
const STICKY_FIX = "html,body{overflow-x:clip}";

export default function EventsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STICKY_FIX }} />
      {children}
    </>
  );
}
