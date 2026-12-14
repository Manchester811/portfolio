"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { useScroll, useTransform } from "framer-motion";
import { createFrameCache } from "./frameCache";
import {
  DESKTOP_BUDGET, MOBILE_BUDGET, FRAME_WIDTH, FRAME_HEIGHT,
  frameFromProgress, isCoarsePointer,
} from "./frameSequence";

const motionQuery = "(prefers-reduced-motion: reduce)";
function subscribeMotion(notify: () => void) {
  const query = matchMedia(motionQuery);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

interface UseFrameSequenceOptions {
  targetRef: React.RefObject<HTMLElement | null>;
  offset?: NonNullable<Parameters<typeof useScroll>[0]>["offset"];
}

export function useFrameSequence({ targetRef, offset }: UseFrameSequenceOptions) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduced = useSyncExternalStore(subscribeMotion, () => matchMedia(motionQuery).matches, () => true);
  const { scrollYProgress } = useScroll({ target: targetRef, offset });
  const zoom = useTransform(scrollYProgress, [0, 1], [1, 1.045]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !wrap || !ctx || reduced) return;

    const mobile = isCoarsePointer() || innerWidth < 768;
    const cache = createFrameCache(mobile ? MOBILE_BUDGET : DESKTOP_BUDGET);
    let active = false;
    let raf = 0;
    let last = -1;
    let requested = -1;

    // Keep the poster visible until a decoded frame is ready. The drawing
    // surface never extends beyond the visible crop, even on high-DPI phones.
    const draw = () => {
      raf = 0;
      if (!active) return;
      const target = frameFromProgress(scrollYProgress.get());
      if (target !== requested) {
        cache.focus(target);
        requested = target;
      }
      const frame = cache.nearestLoaded(target);
      if (!frame || last === frame.index) return;
      const { width, height } = canvas;
      const scale = Math.max(width / FRAME_WIDTH, height / FRAME_HEIGHT) * zoom.get();
      const w = FRAME_WIDTH * scale;
      const h = FRAME_HEIGHT * scale;
      ctx.drawImage(frame.img, (width - w) * 0.76, (height - h) * 0.08, w, h);
      last = frame.index;
    };
    const schedule = () => {
      if (active && !raf) raf = requestAnimationFrame(draw);
    };
    const resize = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (!width || !height) return;
      const ratio = Math.min(devicePixelRatio, mobile ? 1.35 : 1.5, FRAME_WIDTH / width, FRAME_HEIGHT / height);
      const nextW = Math.round(width * ratio);
      const nextH = Math.round(height * ratio);
      if (canvas.width === nextW && canvas.height === nextH) return;
      canvas.width = nextW;
      canvas.height = nextH;
      last = -1;
      schedule();
    });
    const visibility = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      if (active) schedule();
      else cache.pause();
      requested = -1;
    });
    resize.observe(wrap);
    visibility.observe(wrap);
    const unsubscribe = scrollYProgress.on("change", schedule);
    const stop = cache.onFrameReady(schedule);
    return () => {
      active = false;
      unsubscribe();
      stop();
      visibility.disconnect();
      resize.disconnect();
      cancelAnimationFrame(raf);
      cache.dispose();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [scrollYProgress, zoom, reduced]);

  return { canvasRef, wrapRef, progress: scrollYProgress, zoom };
}

export default useFrameSequence;
