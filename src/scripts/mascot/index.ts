/**
 * Starts the rope monkey: finds it on the page, brings it to life, and
 * introduces it to the hand-off that keeps one monkey on screen at a time.
 */
import { registerRopeMascot } from './handoff';
import { createRopeMascot } from './rope';

export function initRopeMascot(): void {
  const rig = document.querySelector<HTMLElement>('[data-rope-mascot]');
  const mascot = rig ? createRopeMascot(rig) : null;
  if (mascot) registerRopeMascot(mascot);
}
