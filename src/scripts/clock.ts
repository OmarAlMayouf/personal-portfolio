/**
 * The Riyadh clock in the hero.
 *
 * The page is built ahead of time, so it cannot know what time it will be
 * when someone opens it. The HTML ships with a placeholder and this fills in
 * the real time, then keeps it current.
 */
import { site } from '@/config/site';

export function initClock(): void {
  const clocks = document.querySelectorAll<HTMLElement>('[data-clock]');
  if (clocks.length === 0) return;

  // Always Western digits in 24-hour form, to match the pixel font.
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: site.timeZone,
    hour: '2-digit',
    minute: '2-digit',
  });

  const tick = (): void => {
    const now = new Date();
    const text = formatter.format(now);
    clocks.forEach((clock) => {
      if (clock.textContent !== text) clock.textContent = text;
      if (clock instanceof HTMLTimeElement) clock.dateTime = now.toISOString();
    });
  };

  tick();
  window.setInterval(tick, 15_000);
}
