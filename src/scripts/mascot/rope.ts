/**
 * The rope monkey: it hangs from a rope at the edge of the page and slides
 * further down as the page scrolls. At the top it waves, at the very bottom
 * it eats a banana, and pressing it scrolls back to the top.
 *
 * Like the gatekeeper it is a stack of still pictures (src/assets/mascot/rope)
 * with `data-pose` choosing which one shows. The markup in RopeMascot.astro
 * nests several empty wrappers, each owning one kind of movement, so that
 * the movements can overlap without fighting:
 *
 *   sway     the slow pendulum swing (CSS loop, width set by --sway)
 *   kick     the tug sideways while scrolling (--kick, set here)
 *   drop     how far down the rope it is (--length, set here)
 *   away     climbing out of sight (data-away, set here)
 *   bounce   the rope giving when it stops (played from here)
 *   body     squash, stretch and the wave (played from here)
 */
import { play, prefersReducedMotion } from '@/scripts/lib/motion';
import type { ScrollState } from '@/scripts/lib/viewport';

type Pose = 'hang' | 'slide' | 'wave' | 'banana';
type Move = 'grab' | 'catch' | 'wave' | 'yum';

export interface RopeMascot {
  /** False when the mascot is not displayed at all (hidden by CSS). */
  readonly visible: boolean;
  /** Moves it to where the page is scrolled. */
  follow(scroll: ScrollState): void;
  /** Sends it up out of sight, or brings it back down. */
  setAway(on: boolean): void;
}

/** Where the rope starts, in pixels from the top: just under the header. */
const ROPE_START = 100;
/** How close to the bottom edge of the window it may hang. */
const BOTTOM_MARGIN = 28;
/** Below this much of the page it counts as "at the top" and waves. */
const TOP_ZONE = 0.02;
/** Above this much of the page it counts as "at the end" and eats. */
const END_ZONE = 0.985;

export function createRopeMascot(rig: HTMLElement): RopeMascot | null {
  const figure = rig.querySelector<HTMLElement>('[data-rope-figure]');
  const body = rig.querySelector<HTMLElement>('[data-rope-body]');
  const bounce = rig.querySelector<HTMLElement>('[data-rope-bounce]');
  const hitArea = rig.querySelector<HTMLElement>('[data-rope-hit]');
  if (!figure) return null;

  // On a right-to-left page the rope hangs on the other side, so sideways moves flip.
  const side = getComputedStyle(rig).direction === 'rtl' ? -1 : 1;

  let progress = 0;
  let lastTop: number | undefined;
  let sliding = false;
  let climbing = false;
  let away = false;
  let hovered = false;
  let waveUntil = 0;
  let beat = 0;
  let slideTimer = 0;
  let climbTimer = 0;

  const move = (kind: Move): void => {
    if (rig.offsetWidth === 0) return;

    if (kind === 'grab') {
      // Sets off: pulls itself in to the rope, then stretches along it.
      play(
        body,
        [
          { offset: 0, transform: 'scale(1, 1)' },
          { offset: 0.25, transform: 'scale(1.07, 0.92)' },
          { offset: 0.6, transform: 'scale(0.96, 1.06)' },
          { offset: 1, transform: 'scale(1, 1)' },
        ],
        { duration: 360, easing: 'ease-out' },
      );
    } else if (kind === 'catch') {
      // Stops: the legs drop, the rope gives a little, and it bounces to rest.
      play(
        body,
        [
          { offset: 0, transform: 'scale(1, 1)' },
          { offset: 0.18, transform: 'scale(0.94, 1.1)' },
          { offset: 0.42, transform: 'scale(1.05, 0.95)' },
          { offset: 0.68, transform: 'scale(0.98, 1.03)' },
          { offset: 1, transform: 'scale(1, 1)' },
        ],
        { duration: 640, easing: 'ease-out' },
      );
      play(
        bounce,
        [
          { offset: 0, transform: 'translateY(0px)' },
          { offset: 0.22, transform: 'translateY(13px)' },
          { offset: 0.5, transform: 'translateY(-6px)' },
          { offset: 0.76, transform: 'translateY(3px)' },
          { offset: 1, transform: 'translateY(0px)' },
        ],
        { duration: 640, easing: 'ease-in-out' },
      );
    } else if (kind === 'wave') {
      // Swings its whole body from the fist as it waves.
      play(
        body,
        [
          { offset: 0, transform: 'rotate(0deg)' },
          { offset: 0.2, transform: `rotate(${6 * side}deg)` },
          { offset: 0.4, transform: `rotate(${-5 * side}deg)` },
          { offset: 0.6, transform: `rotate(${4 * side}deg)` },
          { offset: 0.8, transform: `rotate(${-2 * side}deg)` },
          { offset: 1, transform: 'rotate(0deg)' },
        ],
        { duration: 900, easing: 'ease-in-out' },
      );
    } else {
      // A happy wriggle as the banana comes out.
      play(
        body,
        [
          { offset: 0, transform: 'scale(1, 1)' },
          { offset: 0.3, transform: 'scale(1.06, 0.95)' },
          { offset: 0.65, transform: 'scale(0.97, 1.04)' },
          { offset: 1, transform: 'scale(1, 1)' },
        ],
        { duration: 480, easing: 'ease-out' },
      );
    }
  };

  /** Works out which picture should show right now, and plays the move that goes with a change. */
  const pose = (): void => {
    const waving = hovered || Date.now() < waveUntil;

    let next: Pose;
    if (sliding || climbing) next = 'slide';
    else if (waving || progress < TOP_ZONE) next = 'wave';
    else if (progress > END_ZONE) next = 'banana';
    else next = 'hang';

    const previous = figure.dataset.pose;
    if (previous === next) return;
    figure.dataset.pose = next;

    // Every change of picture comes with a move, so it never just swaps images.
    if (next === 'slide') move('grab');
    else if (previous === 'slide') move('catch');
    else if (next === 'wave') move('wave');
    else if (next === 'banana') move('yum');
  };

  const follow = (scroll: ScrollState): void => {
    progress = scroll.progress;
    const previousTop = lastTop;
    lastTop = scroll.top;
    if (rig.offsetWidth === 0) return;

    // The rope runs from just under the header to just above the bottom of the window.
    const height = figure.offsetHeight || 160;
    const end = Math.max(ROPE_START, Math.min(scroll.view - height - BOTTOM_MARGIN, ROPE_START + scroll.max));
    const length = ROPE_START + (end - ROPE_START) * progress;

    // A longer rope swings through a narrower angle, like a real pendulum.
    const swing = length + height / 2;
    rig.style.setProperty('--length', `${length.toFixed(1)}px`);
    rig.style.setProperty('--sway', Math.min(2.4, Math.max(0.4, 300 / swing)).toFixed(2));

    if (previousTop !== undefined && Math.abs(scroll.top - previousTop) > 0.5) {
      // While the page moves, it is tugged sideways and holds on with both hands.
      const direction = scroll.top > previousTop ? 1 : -1;
      const tug = Math.min(3, Math.max(0.5, 400 / swing)) * direction * side;
      sliding = true;
      rig.style.setProperty('--kick', tug.toFixed(2));
      window.clearTimeout(slideTimer);
      slideTimer = window.setTimeout(() => {
        sliding = false;
        rig.style.setProperty('--kick', '0');
        pose();
      }, 260);
    }

    pose();
  };

  const setAway = (on: boolean): void => {
    if (away === on) return;
    away = on;
    rig.toggleAttribute('data-away', on);
    // Two hands on the rope while it climbs out of sight or comes back down.
    climbing = true;
    window.clearTimeout(climbTimer);
    climbTimer = window.setTimeout(() => {
      climbing = false;
      pose();
    }, 620);
    pose();
  };

  // Pressing it scrolls back to the top; at the top already, it just waves back.
  hitArea?.addEventListener('click', () => {
    waveUntil = Date.now() + 1000;
    pose();
    window.setTimeout(pose, 1050);
    if (progress < TOP_ZONE) {
      move('wave');
      return;
    }
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  });

  // It waves while the mouse is over it. Touch has no "over", so it is ignored.
  hitArea?.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'touch') return;
    hovered = true;
    pose();
  });

  hitArea?.addEventListener('pointerleave', () => {
    hovered = false;
    pose();
  });

  // Small signs of life: a blink while hanging, another wave now and then while waiting at the top.
  const keepAlive = (): void => {
    window.setTimeout(
      () => {
        const current = figure.dataset.pose;
        if (current === 'hang') {
          figure.toggleAttribute('data-blink', true);
          window.setTimeout(() => figure.removeAttribute('data-blink'), 140);
        }
        beat += 1;
        if (current === 'wave' && !away && beat % 2 === 0) move('wave');
        keepAlive();
      },
      2200 + Math.random() * 2800,
    );
  };

  keepAlive();

  // A first wave once it has dropped in.
  window.setTimeout(() => move('wave'), 1700);

  return {
    get visible() {
      return rig.offsetWidth > 0;
    },
    follow,
    setAway,
  };
}
