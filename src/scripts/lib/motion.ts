/**
 * Small helpers for movement.
 *
 * The rule across the site: loops that never stop (breathing, swaying) are
 * CSS animations in the component's <style>; one-off moves that answer
 * something the visitor did (a jump, a wave) are played from a script with
 * `play()` below.
 */

/** True when the visitor has asked their device for less motion. */
export const prefersReducedMotion = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Plays one move on one element and returns it, so it can be cancelled.
 * Quietly does nothing when the element is missing, when the browser cannot
 * animate, or when the visitor asked for less motion.
 */
export function play(
  element: Element | null,
  frames: Keyframe[],
  options: KeyframeAnimationOptions,
): Animation | null {
  if (!element || typeof element.animate !== 'function' || prefersReducedMotion()) return null;
  try {
    return element.animate(frames, options);
  } catch {
    return null;
  }
}

/** Stops a move started with `play()`, if it is still going. */
export function stop(animation: Animation | null): void {
  try {
    animation?.cancel();
  } catch {
    // Already finished or removed: nothing to stop.
  }
}
