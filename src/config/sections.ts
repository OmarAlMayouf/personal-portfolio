/**
 * The page's sections, in order. The header links, the menu and the section
 * headings ("01 Work") all read from this list, so the order and the numbers
 * can never disagree.
 */
export const sectionIds = ['work', 'experience', 'about', 'contact'] as const;

export type SectionId = (typeof sectionIds)[number];

/** "01", "02" and so on. */
export const sectionNumber = (id: SectionId): string => String(sectionIds.indexOf(id) + 1).padStart(2, '0');
