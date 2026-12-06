/**
 * Light and dark mode.
 *
 * The theme is an attribute on <html> (`data-theme="light"` or `"dark"`),
 * which tokens.css reads. The page arrives with the site's default theme
 * (`defaultTheme` in src/config/site.ts); public/theme-init.js swaps in the
 * visitor's saved choice before the page paints; this file handles the
 * toggle button afterwards.
 */
import { site } from '@/config/site';

type Theme = 'light' | 'dark';

const root = document.documentElement;

const currentTheme = (): Theme => (root.dataset.theme === 'dark' ? 'dark' : 'light');

const remember = (theme: Theme): void => {
  try {
    window.localStorage.setItem(site.themeStorageKey, theme);
  } catch {
    // Storage can be blocked (private mode). The choice then lasts for this visit only.
  }
};

/** Wires up every element marked `data-theme-toggle`. */
export function initThemeToggle(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]');

  const apply = (theme: Theme): void => {
    root.dataset.theme = theme;
    buttons.forEach((button) => button.setAttribute('aria-pressed', String(theme === 'dark')));
  };

  apply(currentTheme());

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark';
      apply(next);
      remember(next);
    });
  });
}
