/**
 * Reading how far the page is scrolled, and being told when that changes.
 */

export interface ScrollState {
  /** Pixels scrolled from the top. */
  top: number;
  /** The furthest the page can scroll. */
  max: number;
  /** Height of the visible window. */
  view: number;
  /** 0 at the top of the page, 1 at the very bottom. */
  progress: number;
}

export function readScroll(): ScrollState {
  const page = document.scrollingElement ?? document.documentElement;
  const view = window.innerHeight;
  const top = window.scrollY;
  const max = Math.max(0, page.scrollHeight - view);
  // A page that barely scrolls (under 4px) counts as not scrolling at all.
  const progress = max > 4 ? Math.min(1, Math.max(0, top / max)) : 0;
  return { top, max, view, progress };
}

/**
 * Calls `listener` whenever the page scrolls, the window resizes or the page
 * changes height (images arriving), but never more than once per frame.
 *
 * Returns a function that asks for one extra call, for when something other
 * than scrolling changed what the listener looks at.
 */
export function onViewportChange(listener: () => void): () => void {
  let frame = 0;

  const request = (): void => {
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      listener();
    });
  };

  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request, { passive: true });
  window.addEventListener('load', request, { once: true });
  if ('ResizeObserver' in window) new ResizeObserver(request).observe(document.body);

  request();
  return request;
}
