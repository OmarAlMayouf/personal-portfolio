import type { Locale } from './config';
import { ar } from './strings/ar';
import { en } from './strings/en';
import type { UiStrings } from './strings/schema';

export * from './config';
export { fill } from './fill';
export type { UiStrings };

const strings: Record<Locale, UiStrings> = { en, ar };

/**
 * The interface strings for one language.
 *
 *   const t = ui(locale);
 *   t.nav.work   // "Work" or "الأعمال"
 */
export const ui = (locale: Locale): UiStrings => strings[locale];
