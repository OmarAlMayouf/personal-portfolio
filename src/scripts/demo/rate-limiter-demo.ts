/**
 * The live rate-limiter demo in the Work section.
 *
 * Pressing "Send request" sends a pretend request through a real fixed-window
 * limiter (./fixed-window.ts). Three get through every ten seconds; the
 * fourth is refused until the window ends. Nothing leaves the browser.
 *
 * This file connects three things that know nothing about each other:
 *   the limiter     decides whether a request passes
 *   the page        slots, countdown, console log, the rolling request
 *   the gatekeeper  jumps, blocks and laughs (src/scripts/mascot/gatekeeper.ts)
 *
 * All the elements already exist in RateLimiterDemo.astro; this only fills
 * them in and shows or hides them. Text is always written with `textContent`,
 * never as HTML.
 */
import { demoRule } from '@/config/demo';
import { fill } from '@/i18n/fill';
import type { UiStrings } from '@/i18n/strings/schema';
import { play, stop } from '@/scripts/lib/motion';
import { createGatekeeper } from '@/scripts/mascot/gatekeeper';
import { callGatekeeperIn, registerGatekeeper } from '@/scripts/mascot/handoff';

import { createFixedWindowLimiter } from './fixed-window';

/** The translated sentences, handed over by the component in a data attribute. */
type Messages = Pick<UiStrings['demo'], 'status' | 'says'>;

/** How long the gatekeeper's answer to a press stays up. */
const POKE_LINE_MS = 3600;

/** What the pretend server answers. Console output is English in both languages. */
const RESPONSE_OK = '200 OK  ·  OTP sent';
const RESPONSE_LIMITED = '429 Too Many Requests  ·  retryAfter {s}';

// The request rolls along the track and under the gatekeeper...
const PASS: Keyframe[] = [
  { offset: 0, left: '82px', opacity: 1 },
  { offset: 0.38, left: 'calc(55% - 42px)', opacity: 1 },
  { offset: 0.6, left: 'calc(55% + 26px)', opacity: 1 },
  { offset: 0.82, left: 'max(calc(55% + 42px), calc(100% - 96px))', opacity: 0 },
  { offset: 0.83, left: '82px', opacity: 0 },
  { offset: 1, left: '82px', opacity: 1 },
];

// ...or runs into its hand and rolls back.
const BOUNCE: Keyframe[] = [
  { offset: 0, left: '82px' },
  { offset: 0.4, left: 'max(82px, calc(55% - 42px))' },
  { offset: 0.55, left: 'max(82px, calc(55% - 62px))' },
  { offset: 0.68, left: 'max(82px, calc(55% - 50px))' },
  { offset: 1, left: '82px' },
];

const eased = (frames: Keyframe[]): Keyframe[] => frames.map((frame) => ({ ...frame, easing: 'ease-in-out' }));

function readMessages(root: HTMLElement): Messages | null {
  try {
    return JSON.parse(root.dataset.messages ?? '') as Messages;
  } catch {
    return null;
  }
}

export function initRateLimiterDemo(): void {
  const root = document.querySelector<HTMLElement>('[data-rate-limiter-demo]');
  if (!root) return;

  const messages = readMessages(root);
  const stage = root.querySelector<HTMLElement>('[data-demo-stage]');
  const guard = root.querySelector<HTMLElement>('[data-gatekeeper]');
  const sendButton = root.querySelector<HTMLButtonElement>('[data-demo-send]');
  const statusLine = root.querySelector<HTMLElement>('[data-demo-status]');
  const saysLine = root.querySelector<HTMLElement>('[data-demo-says]');
  const announcer = root.querySelector<HTMLElement>('[data-demo-announce]');
  const hint = root.querySelector<HTMLElement>('[data-demo-hint]');
  const ball = root.querySelector<HTMLElement>('[data-demo-ball]');
  const slots = [...root.querySelectorAll<HTMLElement>('[data-demo-slot]')];
  const passedBalls = [...root.querySelectorAll<HTMLElement>('[data-demo-passed]')];
  const logRows = [...root.querySelectorAll<HTMLElement>('[data-demo-log-row]')];
  if (!messages || !stage || !guard || !sendButton || !statusLine || !saysLine) return;

  const limiter = createFixedWindowLimiter(demoRule.limit, demoRule.windowSeconds * 1000);
  const gatekeeper = createGatekeeper(guard);
  registerGatekeeper(gatekeeper, stage);

  /** The last few answers, oldest first. */
  let log: Array<{ ok: boolean; line: string }> = [];
  /** True from a refused request until its window ends. */
  let refused = false;
  let pokedAt = 0;
  let pokes = 0;
  let ticker = 0;
  let ballMove: Animation | null = null;

  const setText = (element: HTMLElement | null, text: string): void => {
    if (element && element.textContent !== text) element.textContent = text;
  };

  /** Brings every part of the demo in line with the limiter. Safe to call as often as needed. */
  const render = (): void => {
    const now = Date.now();
    const state = limiter.read(now);
    const stern = state.active && refused;
    const poked = pokedAt > 0 && now - pokedAt < POKE_LINE_MS;

    slots.forEach((slot, index) => slot.toggleAttribute('data-used', index >= state.remaining));
    passedBalls.forEach((passed, index) => passed.toggleAttribute('data-on', index < state.used));

    let status: string;
    if (!state.active) status = messages.status.full;
    else if (state.remaining > 0) status = fill(messages.status.left, { n: state.remaining, s: state.retryAfterSeconds });
    else status = fill(messages.status.limited, { s: state.retryAfterSeconds });
    setText(statusLine, status);

    let says: string;
    if (poked) says = messages.says.poked[(pokes - 1) % messages.says.poked.length] ?? '';
    else if (stern) says = fill(messages.says.blocked, { s: state.retryAfterSeconds });
    else if (state.active && state.remaining === 0) says = messages.says.lastOne;
    else if (state.active) says = fill(messages.says.allowed, { n: state.remaining });
    else says = messages.says.idle;
    setText(saysLine, says);

    logRows.forEach((row, index) => {
      const entry = log[index];
      row.hidden = !entry;
      if (!entry) return;
      setText(row, entry.line);
      row.dataset.result = entry.ok ? 'ok' : 'limited';
    });
    if (hint) hint.hidden = log.length > 0;

    // At rest it stands guard, or keeps its hand up while the limit is on.
    gatekeeper.setRest(stern ? 'stop' : 'idle');

    // The countdown only needs to tick while something is counting down.
    if (!state.active && !poked) {
      window.clearInterval(ticker);
      ticker = 0;
    }
  };

  const keepTicking = (): void => {
    if (!ticker) ticker = window.setInterval(render, 250);
  };

  const roll = (frames: Keyframe[]): void => {
    stop(ballMove);
    ballMove = play(ball, eased(frames), { duration: 900 });
  };

  sendButton.addEventListener('click', () => {
    callGatekeeperIn();

    const verdict = limiter.hit(Date.now());
    // A new window starts the console afresh; otherwise keep the last three lines.
    const earlier = verdict.openedWindow ? [] : log.slice(-(logRows.length - 1));
    refused = !verdict.allowed;

    if (verdict.allowed) {
      gatekeeper.setRest('idle');
      gatekeeper.jump();
      roll(PASS);
      log = [...earlier, { ok: true, line: RESPONSE_OK }];
    } else {
      gatekeeper.setRest('stop');
      gatekeeper.block();
      roll(BOUNCE);
      log = [...earlier, { ok: false, line: fill(RESPONSE_LIMITED, { s: verdict.retryAfterSeconds }) }];
    }

    render();
    // Screen readers hear the outcome once, not the countdown every second.
    setText(announcer, statusLine.textContent ?? '');
    keepTicking();
  });

  guard.addEventListener('click', () => {
    pokedAt = Date.now();
    pokes += 1;
    gatekeeper.laugh();
    render();
    setText(announcer, saysLine.textContent ?? '');
    keepTicking();
  });

  render();
}
