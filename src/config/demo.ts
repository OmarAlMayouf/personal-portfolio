/**
 * The rule the live rate-limiter demo enforces.
 *
 * It is written once here and read twice: by the code sample printed in the
 * demo (`@RateLimit(limit = 3, duration = 10)`) and by the script that runs
 * the demo, so the two can never disagree.
 *
 * The wording in src/i18n ("three requests per ten seconds", "3 of 3 left")
 * also mentions these numbers: change them there too if you change them here.
 */
export const demoRule = {
  /** Requests allowed per window. */
  limit: 3,
  /** Length of the window, in seconds. */
  windowSeconds: 10,
} as const;
