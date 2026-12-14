import { TOTAL_FRAMES, clampFrameIndex, framePath, type FrameBudget } from "./frameSequence";

export function createFrameCache(budget: FrameBudget) {
  const decoded = new Map<number, HTMLImageElement>();
  const pending = new Set<number>();
  const failed = new Set<number>();
  const listeners = new Set<() => void>();
  const queue: number[] = [];
  let center = 0;
  let direction = 1;
  let disposed = false;

  async function load(index: number) {
    pending.add(index);
    const image = new Image();
    image.decoding = "async";
    image.src = framePath(index);
    try {
      // Count decode time against concurrency, not just transfer time.
      await image.decode();
      if (disposed) return;
      decoded.set(index, image);
      if (decoded.size > budget.maxCached) {
        let farthest = index;
        for (const key of decoded.keys()) {
          if (Math.abs(key - center) > Math.abs(farthest - center)) farthest = key;
        }
        decoded.delete(farthest);
      }
      listeners.forEach(notify => notify());
    } catch {
      failed.add(index);
    } finally {
      pending.delete(index);
      pump();
    }
  }

  function pump() {
    while (!disposed && pending.size < budget.maxConcurrent && queue.length) {
      const next = queue.shift()!;
      if (!decoded.has(next) && !pending.has(next) && !failed.has(next)) void load(next);
    }
  }

  return {
    focus(index: number) {
      const jump = index - center;
      direction = Math.sign(jump) || direction;
      center = clampFrameIndex(index);
      queue.length = 0;
      queue.push(center);
      // On a fling, leave room for the next scroll target instead of
      // starting a batch of decodes the viewer will have already passed.
      const ahead = Math.abs(jump) > budget.lookAhead ? 1 : budget.lookAhead;
      for (let i = 1; i <= ahead; i++) {
        const next = center + direction * i;
        if (next >= 0 && next < TOTAL_FRAMES) queue.push(next);
        if (i <= budget.lookBehind) {
          const previous = center - direction * i;
          if (previous >= 0 && previous < TOTAL_FRAMES) queue.push(previous);
        }
      }
      pump();
    },
    nearestLoaded(target: number) {
      let nearest: { index: number; img: HTMLImageElement } | null = null;
      for (const [index, img] of decoded) {
        if (!nearest || Math.abs(index - target) < Math.abs(nearest.index - target)) nearest = { index, img };
      }
      return nearest;
    },
    onFrameReady(fn: () => void) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    pause() { queue.length = 0; },
    dispose() {
      disposed = true;
      queue.length = 0;
      listeners.clear();
      decoded.clear();
    },
  };
}
