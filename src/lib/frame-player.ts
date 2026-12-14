// A channel shows one frame at a time; play() runs a list of [frame, ms] steps, wait() pauses, stop() cancels both.
export type FrameStep = readonly [frame: number, ms: number];

export function createChannel(show: (frame: number) => void) {
  let timer: number | undefined;
  let stopped = false;

  const play = (steps: readonly FrameStep[]) =>
    new Promise<void>((resolve) => {
      let index = 0;
      const next = () => {
        if (stopped) {
          return;
        }
        if (index === steps.length) {
          resolve();
          return;
        }
        const [frame, ms] = steps[index];
        index += 1;
        show(frame);
        timer = window.setTimeout(next, ms);
      };
      next();
    });

  const wait = (ms: number) =>
    new Promise<void>((resolve) => {
      timer = window.setTimeout(() => {
        if (!stopped) {
          resolve();
        }
      }, ms);
    });

  const stop = () => {
    stopped = true;
    window.clearTimeout(timer);
  };

  return { play, wait, stop, isStopped: () => stopped };
}

export function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
