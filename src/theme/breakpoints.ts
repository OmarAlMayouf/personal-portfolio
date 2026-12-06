/**
 * Screen-width breakpoints, for the few scripts that need them.
 *
 * CSS cannot read variables inside `@media (...)`, so the same numbers are
 * written by hand in the stylesheets. If you change one here, search the
 * project for the old number and change it there too.
 */
export const breakpoints = {
  /** Below this the header links collapse into the menu button. */
  menu: 900,
  /** Below this the theme toggle and "Let's talk" move into the menu. */
  phone: 520,
  /** Below this the logo and header gaps tighten. */
  compact: 400,
} as const;

export type BreakpointName = keyof typeof breakpoints;

/** A ready-made media query string, for `window.matchMedia`. */
export const below = (name: BreakpointName): string => `(max-width: ${breakpoints[name]}px)`;
