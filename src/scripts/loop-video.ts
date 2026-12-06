/**
 * The short looping clips behind the three main projects.
 *
 * The page ships with a still picture for each. A clip is only fetched once
 * its tile is about to come on screen, and visitors who asked for less motion
 * (or to save data) keep the still.
 *
 * Only one clip plays at a time, and this is deliberate. Chrome draws a page
 * at full speed while one video plays, but slows the whole page down, to
 * roughly the videos' own frame rate, as soon as two play together. Measured
 * on this page on a 120 Hz screen: 120 frames a second with one clip playing,
 * about 35 with two or three, which makes scrolling feel heavy.
 *
 * So the clips on screen take turns. One plays through once, rests on its
 * last frame, and the next one goes. A clip that is alone on screen simply
 * loops. Each clip ends where it began, so the hand-over is not a jump.
 */
import { prefersReducedMotion } from '@/scripts/lib/motion';

/** Start fetching a clip a little before its tile is visible. */
const LOAD_AHEAD = '240px 0px';
/** A clip is in the running for a turn once this much of it is showing. */
const ENOUGH_SHOWING = 0.5;

const savesData = (): boolean => {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return connection?.saveData === true;
};

export function initLoopVideos(): void {
  const videos = [...document.querySelectorAll<HTMLVideoElement>('[data-loop-video]')];
  if (videos.length === 0 || !('IntersectionObserver' in window)) return;
  if (prefersReducedMotion() || savesData()) return;

  /** How much of each clip is showing right now, from 0 to 1. */
  const showing = new Map<HTMLVideoElement, number>();
  /** The one clip that has the turn. */
  let current: HTMLVideoElement | null = null;

  const shown = (video: HTMLVideoElement): number => showing.get(video) ?? 0;

  // The address waits in data-src so the browser fetches nothing until the clip is near.
  const load = (video: HTMLVideoElement): void => {
    if (video.getAttribute('src') || !video.dataset.src) return;
    video.preload = 'auto';
    video.src = video.dataset.src;
  };

  /** The clips that may take a turn, in the order they appear on the page. */
  const waiting = (): HTMLVideoElement[] => {
    const wellShown = videos.filter((video) => shown(video) >= ENOUGH_SHOWING);
    if (wellShown.length > 0) return wellShown;
    // Nothing is half on screen: whichever shows the most gets the turn, if any shows at all.
    const most = videos.reduce((best, video) => (shown(video) > shown(best) ? video : best));
    return shown(most) > 0 ? [most] : [];
  };

  /**
   * Gives the turn to the right clip. Called whenever what is on screen
   * changes, and with `finished` when a clip has played through.
   */
  const giveTurn = (finished?: HTMLVideoElement): void => {
    const queue = waiting();

    let next: HTMLVideoElement | null;
    if (finished) {
      // The clip after the one that just finished, going round again at the end.
      next = queue[(queue.indexOf(finished) + 1) % queue.length] ?? null;
    } else {
      // Whoever has the turn keeps it while it is still on screen.
      next = current && queue.includes(current) ? current : (queue[0] ?? null);
    }

    if (current && current !== next) current.pause();
    current = next;
    if (!current) return;

    // Alone on screen, a clip loops. With others waiting, it stops at its end and hands over.
    current.loop = queue.length === 1;
    load(current);
    if (current.paused || current.ended) {
      // Browsers may refuse to autoplay; the still picture simply stays.
      current.play().catch(() => undefined);
    }
  };

  const visibility = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        showing.set(entry.target as HTMLVideoElement, entry.isIntersecting ? entry.intersectionRatio : 0);
      }
      giveTurn();
    },
    { threshold: [0, 0.25, ENOUGH_SHOWING, 0.75, 1] },
  );

  const nearby = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        load(entry.target as HTMLVideoElement);
        nearby.unobserve(entry.target);
      }
    },
    { rootMargin: LOAD_AHEAD },
  );

  for (const video of videos) {
    video.muted = true;
    // Fade the clip in over the still once it is really playing.
    video.addEventListener('playing', () => video.toggleAttribute('data-playing', true), { once: true });
    video.addEventListener('ended', () => giveTurn(video));
    visibility.observe(video);
    nearby.observe(video);
  }
}
