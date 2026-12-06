/**
 * What every link that leaves this site carries.
 *
 * `noopener` stops the page that opens from reaching back into this one
 * through `window.opener`; `noreferrer` keeps this site's address out of the
 * request it receives. Keeping the two attributes in one place means no
 * external link can forget them.
 */
export const newTabAttributes = {
  target: '_blank',
  rel: 'noopener noreferrer',
} as const;
