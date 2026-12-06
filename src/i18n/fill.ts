/**
 * Fills `{name}` placeholders in a string:
 *
 *   fill('{n} of 3 left', { n: 2 })   // "2 of 3 left"
 *
 * It lives in its own file so that scripts running in the browser can import
 * it without pulling every translated string along with it.
 */
export const fill = (template: string, values: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
