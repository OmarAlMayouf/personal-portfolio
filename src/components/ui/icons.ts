/**
 * The line icons used across the site. Each is a single SVG path.
 * `box` is the size of the drawing grid, `stroke` the line thickness on it.
 */
export const icons = {
  'arrow-down': { box: 16, stroke: 1.6, path: 'M8 3v10M4 9l4 4 4-4' },
  'arrow-up': { box: 16, stroke: 1.6, path: 'M8 13V3M4 7l4-4 4 4' },
  'arrow-right': { box: 16, stroke: 1.6, path: 'M3 8h10M9 4l4 4-4 4' },
  'arrow-up-right': { box: 16, stroke: 1.6, path: 'M5 11 11 5M6 5h5v5' },
  download: { box: 16, stroke: 1.4, path: 'M8 2v8M5 7l3 3 3-3M3 13h10' },
  menu: { box: 20, stroke: 1.8, path: 'M3 6h14M3 10h14M3 14h14' },
  close: { box: 20, stroke: 1.8, path: 'M5 5l10 10M15 5 5 15' },
} as const;

/** `theme` is the half-filled circle; it is drawn by Icon.astro itself. */
export type IconName = keyof typeof icons | 'theme';
