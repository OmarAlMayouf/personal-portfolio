/*
 * Applies the visitor's saved colour theme before the page paints, so someone
 * who chose dark mode never sees a flash of light first. It is a separate tiny
 * file (not inline) so the content security policy can forbid inline scripts
 * altogether.
 *
 * The page arrives already marked with the site's default theme, which is set
 * once as `defaultTheme` in src/config/site.ts. Only a choice the visitor made
 * with the toggle changes it: the device's own dark-mode setting is
 * deliberately not followed.
 *
 * The storage key must match `themeStorageKey` in src/config/site.ts.
 */
(function () {
  var root = document.documentElement;
  var theme = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';

  try {
    var saved = window.localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') theme = saved;
  } catch (error) {
    /* Storage can be blocked (private mode). The default theme stays. */
  }

  root.setAttribute('data-theme', theme);

  /* Keeps the browser's own parts (the blank page before the styles load) in the same theme. */
  var scheme = document.querySelector('meta[name="color-scheme"]');
  if (scheme) scheme.setAttribute('content', theme);
})();
