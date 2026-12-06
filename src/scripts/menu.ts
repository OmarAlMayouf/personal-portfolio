/**
 * The menu on tablets and phones.
 *
 * The header's four links turn into a menu button below 900px. Pressing it
 * unfolds a sheet under the header; choosing a section, pressing Escape or
 * widening the window folds it away again.
 *
 * While the menu is open, <html> carries `data-menu-open`, so other parts of
 * the page (the rope mascot) can step out of the way.
 */
import { below } from '@/theme/breakpoints';

export function initMenu(): void {
  const button = document.querySelector<HTMLButtonElement>('[data-menu-button]');
  const menu = document.querySelector<HTMLElement>('[data-menu]');
  if (!button || !menu) return;

  const isOpen = (): boolean => !menu.hasAttribute('hidden');

  const setOpen = (open: boolean): void => {
    menu.toggleAttribute('hidden', !open);
    button.setAttribute('aria-expanded', String(open));
    document.documentElement.toggleAttribute('data-menu-open', open);
  };

  button.addEventListener('click', () => setOpen(!isOpen()));

  // Choosing a section closes the menu; the link itself does the scrolling.
  menu.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      button.focus();
    }
  });

  // If the window grows past the breakpoint, the full header is back: close up.
  window.matchMedia(below('menu')).addEventListener('change', (query) => {
    if (!query.matches) setOpen(false);
  });
}
