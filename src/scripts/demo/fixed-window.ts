/**
 * A fixed-window rate limiter, the algorithm behind the library the demo is
 * about: allow `limit` requests per window, refuse the rest until the window
 * ends, then start counting again from the next request.
 *
 * This file knows nothing about the page. It takes the current time as an
 * argument instead of reading the clock, so it is easy to reason about and
 * to test: same inputs, same answer.
 */

export interface LimiterState {
  /** True while a window is open. */
  active: boolean;
  /** Requests counted in the open window. */
  used: number;
  /** Requests still allowed in the open window. */
  remaining: number;
  /** Whole seconds until the window ends; 0 when none is open. */
  retryAfterSeconds: number;
}

export interface Verdict extends LimiterState {
  /** Whether this request was let through. */
  allowed: boolean;
  /** True when this request opened a new window. */
  openedWindow: boolean;
}

export interface FixedWindowLimiter {
  /** Counts one request and says whether it may pass. */
  hit(now: number): Verdict;
  /** The state right now, without counting anything. */
  read(now: number): LimiterState;
}

export function createFixedWindowLimiter(limit: number, windowMs: number): FixedWindowLimiter {
  let windowStart = 0;
  let used = 0;

  const isOpen = (now: number): boolean => windowStart > 0 && now - windowStart < windowMs;

  const read = (now: number): LimiterState => {
    if (!isOpen(now)) return { active: false, used: 0, remaining: limit, retryAfterSeconds: 0 };
    return {
      active: true,
      used,
      remaining: Math.max(0, limit - used),
      retryAfterSeconds: Math.max(1, Math.ceil((windowMs - (now - windowStart)) / 1000)),
    };
  };

  const hit = (now: number): Verdict => {
    const openedWindow = !isOpen(now);
    if (openedWindow) {
      windowStart = now;
      used = 0;
    }
    const allowed = used < limit;
    if (allowed) used += 1;
    return { ...read(now), allowed, openedWindow };
  };

  return { hit, read };
}
