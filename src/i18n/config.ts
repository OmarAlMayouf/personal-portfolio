/**
 * The languages the site is published in.
 *
 * Adding a language means: add it here, add it to `i18n.locales` in
 * astro.config.ts, add a strings file in ./strings, add a page under
 * src/pages/<code>/, and TypeScript will then point at every piece of
 * content that still needs translating.
 */
export const locales = ['en', 'ar'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export interface LocaleInfo {
  /** Value for the HTML `lang` attribute. */
  lang: string;
  /** Text direction. */
  dir: 'ltr' | 'rtl';
  /** The language's own name, for the switcher's accessible label. */
  nativeName: string;
  /** What the switcher button shows. */
  shortLabel: string;
  /** Where this language's home page lives. */
  path: string;
  /** Locale code for Open Graph tags. */
  ogLocale: string;
}

export const localeInfo: Record<Locale, LocaleInfo> = {
  en: { lang: 'en', dir: 'ltr', nativeName: 'English', shortLabel: 'EN', path: '/', ogLocale: 'en_US' },
  ar: { lang: 'ar', dir: 'rtl', nativeName: 'العربية', shortLabel: 'ع', path: '/ar/', ogLocale: 'ar_SA' },
};

/** A value that exists once per language, for example `{ en: 'Work', ar: 'الأعمال' }`. */
export type Localized<T = string> = Record<Locale, T>;

/** Reads the right language out of a `Localized` value. */
export const pick = <T>(value: Localized<T>, locale: Locale): T => value[locale];

/** The other language: what the switcher links to, and the small second word in section headings. */
export const otherLocale = (locale: Locale): Locale => (locale === 'en' ? 'ar' : 'en');
