/**
 * Facts about the site itself that do not change with the language.
 * Wording that a visitor reads belongs in src/i18n or src/data instead.
 */

const github = 'https://github.com/OmarAlMayouf';
const linkedin = 'https://www.linkedin.com/in/omaralmayouf';

export const site = {
  url: 'https://omaralmayouf.com',
  ownerName: 'Omar AlMayouf',
  email: 'omaralmayouf@gmail.com',
  links: { github, linkedin },
  /** The same profiles as a list, for places that show them side by side. Brand names are not translated. */
  profiles: [
    { id: 'github', label: 'GitHub', href: github },
    { id: 'linkedin', label: 'LinkedIn', href: linkedin },
  ],
  /** Served from /public, so the address stays the same across builds. */
  resumePath: '/omar-almayouf-resume.pdf',
  /** The clock in the hero shows this time zone. */
  timeZone: 'Asia/Riyadh',
  /**
   * The theme the site opens in: 'light' or 'dark'. Everyone sees this one
   * first, whatever their device is set to; it changes only when a visitor
   * presses the theme toggle, and that choice is then remembered.
   */
  defaultTheme: 'light',
  /** Where the theme choice is remembered in the browser. */
  themeStorageKey: 'theme',
} as const;
