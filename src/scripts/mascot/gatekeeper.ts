/**
 * The gatekeeper: the small monkey standing on the request track in the
 * rate-limiter demo. It jumps to let a request roll under it, puts a hand up
 * to refuse one, and laughs when pressed.
 *
 * It is drawn as six still pictures stacked on top of each other
 * (src/assets/mascot/gatekeeper). `data-pose` on the element chooses which
 * one shows, and the CSS in RateLimiterDemo.astro does the showing. What
 * makes it feel alive is that every change of picture comes with a body move:
 * a squash before the jump, a stretch in the air, a wobble on landing.
 *
 * This file only knows how the character moves. When it moves is decided by
 * the demo (src/scripts/demo) and by the hand-off between the two monkeys
 * (./handoff.ts).
 */
import { play, prefersReducedMotion, stop } from '@/scripts/lib/motion';

type Pose = 'idle' | 'crouch' | 'jump' | 'stop' | 'laugh';

/** How it stands between moves: on guard, or with its hand still up. */
export type RestPose = 'idle' | 'stop';

export interface Gatekeeper {
  /** True while it is standing in the demo, false while it is under the track. */
  readonly present: boolean;
  /** Lets a request through. */
  jump(): void;
  /** Refuses a request. */
  block(): void;
  /** Reacts to being pressed. */
  laugh(): void;
  setRest(pose: RestPose): void;
  /** Brings it up onto the track or sends it back under. `instant` skips the entrance. */
  setPresent(on: boolean, options?: { instant?: boolean }): void;
}

/** One step of a pose timeline: [milliseconds from the start, pose]. */
type Step = readonly [number, Pose];

export function createGatekeeper(element: HTMLElement): Gatekeeper {
  const body = element.querySelector<HTMLElement>('[data-gatekeeper-body]');
  const shadow = element.querySelector<HTMLElement>('[data-gatekeeper-shadow]');

  let pose: Pose = 'idle';
  let rest: RestPose = 'idle';
  let busy = false;
  let present = false;
  let liftedAt = 0;
  let timers: number[] = [];
  let bodyMove: Animation | null = null;
  let shadowMove: Animation | null = null;

  const setPose = (next: Pose): void => {
    pose = next;
    if (element.dataset.pose !== next) element.dataset.pose = next;
  };

  const clearTimers = (): void => {
    timers.forEach((id) => window.clearTimeout(id));
    timers = [];
  };

  /** Shows poses on a timeline, then returns to the resting pose after `done` milliseconds. */
  const sequence = (steps: readonly Step[], done: number): void => {
    clearTimers();
    busy = true;
    for (const [at, next] of steps) {
      if (at <= 0) setPose(next);
      else timers.push(window.setTimeout(() => setPose(next), at));
    }
    timers.push(
      window.setTimeout(() => {
        busy = false;
        setPose(rest);
      }, done),
    );
  };

  // One body move at a time: a new one replaces whatever was still playing.
  const moveBody = (frames: Keyframe[], duration: number): void => {
    stop(bodyMove);
    bodyMove = play(body, frames, { duration });
  };

  const moveShadow = (frames: Keyframe[], duration: number): void => {
    stop(shadowMove);
    shadowMove = play(shadow, frames, { duration });
  };

  /** True during the part of a jump when its feet are off the track. */
  const inAir = (): boolean => {
    const now = Date.now();
    return liftedAt > 0 && now > liftedAt + 140 && now < liftedAt + 640;
  };

  /**
   * Crouch, spring up with the arms out, hang while the request rolls under,
   * land, settle. Asked again while still in the air, it kicks a little
   * higher instead of starting over from the ground.
   */
  const jump = (): void => {
    const air = inAir();
    liftedAt = Date.now();

    sequence(
      air
        ? [
            [0, 'jump'],
            [662, 'crouch'],
          ]
        : [
            [0, 'crouch'],
            [100, 'jump'],
            [662, 'crouch'],
          ],
      770,
    );

    const takeOff: Keyframe[] = air
      ? [
          { offset: 0, transform: 'translateY(-34px) scale(0.97, 1.04) rotate(2deg)', easing: 'ease-out' },
          { offset: 0.2, transform: 'translateY(-52px) scale(1.03, 0.97) rotate(-3deg)', easing: 'ease-in-out' },
        ]
      : [
          { offset: 0, transform: 'translateY(0px) scale(1, 1) rotate(0deg)', easing: 'ease-out' },
          {
            offset: 0.11,
            transform: 'translateY(0px) scale(1.08, 0.88) rotate(0deg)',
            easing: 'cubic-bezier(.2,.8,.3,1)',
          },
          { offset: 0.2, transform: 'translateY(-20px) scale(0.93, 1.1) rotate(-3deg)', easing: 'ease-out' },
        ];

    moveBody(
      [
        ...takeOff,
        { offset: 0.4, transform: 'translateY(-46px) scale(1, 1) rotate(2deg)', easing: 'ease-in-out' },
        { offset: 0.56, transform: 'translateY(-43px) scale(1.01, 0.99) rotate(-2deg)', easing: 'ease-in' },
        { offset: 0.72, transform: 'translateY(0px) scale(0.95, 1.07) rotate(0deg)', easing: 'ease-out' },
        { offset: 0.8, transform: 'translateY(0px) scale(1.1, 0.86) rotate(0deg)', easing: 'ease-out' },
        { offset: 0.9, transform: 'translateY(0px) scale(0.98, 1.03) rotate(0deg)', easing: 'ease-in-out' },
        { offset: 1, transform: 'translateY(0px) scale(1, 1) rotate(0deg)' },
      ],
      920,
    );

    // The shadow shrinks and fades while the body is off the ground.
    const shadowStart: Keyframe[] = air
      ? [{ offset: 0, transform: 'scale(0.6)', opacity: 0.4 }]
      : [
          { offset: 0, transform: 'scale(1)', opacity: 1 },
          { offset: 0.11, transform: 'scale(1.12)', opacity: 1 },
        ];

    moveShadow(
      [
        ...shadowStart,
        { offset: 0.4, transform: 'scale(0.55)', opacity: 0.35 },
        { offset: 0.56, transform: 'scale(0.58)', opacity: 0.35 },
        { offset: 0.72, transform: 'scale(1.05)', opacity: 1 },
        { offset: 0.8, transform: 'scale(1.16)', opacity: 1 },
        { offset: 1, transform: 'scale(1)', opacity: 1 },
      ],
      920,
    );
  };

  /**
   * Leans back, then thrusts the hand out to meet the request, and holds it.
   * If the limit hits while it is still in the air, it drops straight down
   * into the stop.
   */
  const block = (): void => {
    const air = inAir();
    liftedAt = 0;

    sequence([[0, 'stop']], 900);

    const windUp: Keyframe[] = air
      ? [
          {
            offset: 0,
            transform: 'translateX(0px) translateY(-34px) rotate(3deg) scale(0.97, 1.04)',
            easing: 'ease-in',
          },
          {
            offset: 0.16,
            transform: 'translateX(3px) translateY(0px) rotate(3deg) scale(1.09, 0.89)',
            easing: 'ease-out',
          },
        ]
      : [
          { offset: 0, transform: 'translateX(0px) translateY(0px) rotate(0deg) scale(1, 1)', easing: 'ease-out' },
          {
            offset: 0.18,
            transform: 'translateX(5px) translateY(0px) rotate(4deg) scale(0.97, 1.03)',
            easing: 'cubic-bezier(.4,0,.2,1)',
          },
        ];

    moveBody(
      [
        ...windUp,
        {
          offset: 0.36,
          transform: 'translateX(-8px) translateY(0px) rotate(-6deg) scale(1.05, 0.97)',
          easing: 'ease-out',
        },
        { offset: 0.48, transform: 'translateX(-4px) translateY(0px) rotate(-3deg) scale(1, 1)' },
        { offset: 0.58, transform: 'translateX(-6px) translateY(0px) rotate(-4deg) scale(1, 1)' },
        { offset: 0.68, transform: 'translateX(-3px) translateY(0px) rotate(-2deg) scale(1, 1)' },
        { offset: 0.78, transform: 'translateX(-5px) translateY(0px) rotate(-3deg) scale(1, 1)' },
        { offset: 1, transform: 'translateX(0px) translateY(0px) rotate(0deg) scale(1, 1)' },
      ],
      900,
    );

    if (air) {
      moveShadow(
        [
          { offset: 0, transform: 'scale(0.6)', opacity: 0.4 },
          { offset: 0.16, transform: 'scale(1.14)', opacity: 1 },
          { offset: 0.4, transform: 'scale(1)', opacity: 1 },
          { offset: 1, transform: 'scale(1)', opacity: 1 },
        ],
        900,
      );
    }
  };

  /** A flinch, then a belly laugh that shakes it. */
  const laugh = (): void => {
    liftedAt = 0;

    sequence([[70, 'laugh']], 840);

    moveBody(
      [
        { offset: 0, transform: 'scale(1, 1) rotate(0deg)', easing: 'ease-out' },
        { offset: 0.08, transform: 'scale(1.07, 0.91) rotate(0deg)' },
        { offset: 0.2, transform: 'scale(0.96, 1.07) rotate(3deg)' },
        { offset: 0.32, transform: 'scale(1.04, 0.96) rotate(-1deg)' },
        { offset: 0.44, transform: 'scale(0.97, 1.05) rotate(3deg)' },
        { offset: 0.56, transform: 'scale(1.03, 0.97) rotate(0deg)' },
        { offset: 0.68, transform: 'scale(0.98, 1.04) rotate(2deg)' },
        { offset: 0.82, transform: 'scale(1.02, 0.98) rotate(0deg)' },
        { offset: 1, transform: 'scale(1, 1) rotate(0deg)' },
      ],
      900,
    );
  };

  const setRest = (next: RestPose): void => {
    if (rest === next) return;
    rest = next;
    if (!busy) setPose(next);
  };

  const setPresent = (on: boolean, { instant = false }: { instant?: boolean } = {}): void => {
    if (present === on) return;
    present = on;
    // The CSS keeps it under the track unless this says "true".
    element.dataset.here = String(on);
    if (instant || prefersReducedMotion()) {
      clearTimers();
      busy = false;
      setPose(rest);
      return;
    }

    if (on) {
      // Pops up from under the track with its arms in the air, lands in a crouch, stands up.
      sequence(
        [
          [0, 'jump'],
          [820, 'crouch'],
        ],
        960,
      );
      play(
        element,
        [
          { offset: 0, transform: 'translateY(150px)', easing: 'cubic-bezier(.2,.7,.3,1)' },
          { offset: 0.6, transform: 'translateY(-16px)', easing: 'ease-in' },
          { offset: 0.8, transform: 'translateY(0px)' },
          { offset: 1, transform: 'translateY(0px)' },
        ],
        { duration: 780, delay: 200, fill: 'backwards' },
      );
      play(
        body,
        [
          { offset: 0, transform: 'scale(1, 1)' },
          { offset: 0.76, transform: 'scale(0.96, 1.06)' },
          { offset: 0.85, transform: 'scale(1.1, 0.86)' },
          { offset: 0.93, transform: 'scale(0.98, 1.03)' },
          { offset: 1, transform: 'scale(1, 1)' },
        ],
        { duration: 780, delay: 200 },
      );
    } else {
      // Ducks and drops back under the track.
      clearTimers();
      busy = false;
      setPose('crouch');
      play(
        element,
        [
          { offset: 0, transform: 'translateY(0px)', easing: 'ease-out' },
          { offset: 0.3, transform: 'translateY(-10px)', easing: 'ease-in' },
          { offset: 1, transform: 'translateY(150px)' },
        ],
        { duration: 380 },
      );
    }
  };

  // A small sign of life: it blinks every few seconds while standing still.
  const blink = (): void => {
    if (!present || busy || pose !== 'idle') return;
    element.toggleAttribute('data-blink', true);
    window.setTimeout(() => element.removeAttribute('data-blink'), 140);
  };

  const keepAlive = (): void => {
    window.setTimeout(
      () => {
        blink();
        keepAlive();
      },
      2200 + Math.random() * 2800,
    );
  };

  keepAlive();

  return {
    get present() {
      return present;
    },
    jump,
    block,
    laugh,
    setRest,
    setPresent,
  };
}
