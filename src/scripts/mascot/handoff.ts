/**
 * One monkey at a time.
 *
 * The page has two of them: the rope monkey at the edge of the screen and
 * the gatekeeper inside the rate-limiter demo. Seeing both at once reads as
 * two characters, so they hand over to each other: while the demo sits in
 * the reading zone (or is being used), the gatekeeper is on its track and
 * the rope monkey climbs out of sight; everywhere else it is the other way
 * round.
 *
 * Each character registers itself here from its own component, so neither
 * needs to know the other exists. If the rope monkey is not on the page (or
 * is hidden), the gatekeeper simply arrives the first time its demo is seen
 * and stays.
 */
import { onViewportChange, readScroll } from '@/scripts/lib/viewport';
import { below } from '@/theme/breakpoints';

import type { Gatekeeper } from './gatekeeper';
import type { RopeMascot } from './rope';

let gatekeeper: Gatekeeper | null = null;
let stage: HTMLElement | null = null;
let rope: RopeMascot | null = null;

/** The visitor pressed "Send request": the gatekeeper stays until the demo leaves the screen. */
let engaged = false;
/** The gatekeeper has been seen at least once. */
let arrived = false;
/** Whether the gatekeeper currently has the stage. */
let inDemo = false;

let requestSync: (() => void) | null = null;

const menuIsOpen = (): boolean =>
  document.documentElement.hasAttribute('data-menu-open') && window.matchMedia(below('menu')).matches;

function sync(): void {
  const scroll = readScroll();
  const ropeInPlay = rope !== null && rope.visible;

  let demo = false;
  let ropeAway = false;

  if (gatekeeper && stage) {
    const box = stage.getBoundingClientRect();
    const shown = Math.min(box.bottom, scroll.view) - Math.max(box.top, 0);

    if (ropeInPlay && scroll.max > 4) {
      const onScreen = shown > 40;
      if (!onScreen) engaged = false;

      // The reading zone: the demo's middle is above the lower part of the
      // window and its bottom has not yet slid under the header. The limits
      // are looser once the gatekeeper is in, so it does not flicker at the edge.
      const centre = box.top + box.height / 2;
      const inZone =
        scroll.progress >= 0.02 &&
        centre < scroll.view * (inDemo ? 0.86 : 0.78) &&
        box.bottom > (inDemo ? 150 : 190);

      demo = onScreen && (engaged || inZone);
      ropeAway = demo;
    } else {
      // No rope monkey to hand over to: arrive once most of the demo is visible, and stay.
      demo = arrived || shown >= box.height * 0.6;
    }
  }

  if (demo) arrived = true;
  inDemo = demo;

  if (rope) {
    rope.follow(scroll);
    // The open menu also sends the rope monkey up out of the way.
    rope.setAway(ropeAway || (ropeInPlay && menuIsOpen()));
  }

  gatekeeper?.setPresent(demo);
}

function start(): void {
  if (requestSync) {
    requestSync();
    return;
  }
  requestSync = onViewportChange(sync);

  // src/scripts/menu.ts marks <html> while the menu is open; watch for that.
  new MutationObserver(() => requestSync?.()).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-menu-open'],
  });
}

/** Called by the demo once its gatekeeper exists. `stageElement` is the track it stands on. */
export function registerGatekeeper(character: Gatekeeper, stageElement: HTMLElement): void {
  gatekeeper = character;
  stage = stageElement;
  start();
}

/** Called by the rope mascot once it exists. */
export function registerRopeMascot(mascot: RopeMascot): void {
  rope = mascot;
  start();
}

/** Using the demo calls the gatekeeper in at once, wherever the page is scrolled to. */
export function callGatekeeperIn(): void {
  engaged = true;
  arrived = true;
  gatekeeper?.setPresent(true, { instant: true });
  requestSync?.();
}
