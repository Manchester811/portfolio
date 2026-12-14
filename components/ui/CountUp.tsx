"use client";

import { useRef, useEffect } from "react";
import { animate, useInView } from "framer-motion";
import { useReducedMotion } from "framer-motion";

interface CountUpProps {
  end: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

export function CountUp({
  end,
  decimals = 0,
  suffix = "",
  prefix = "",
  duration = 1200,
  className,
}: CountUpProps) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  useEffect(() => {
    const node = ref.current;
    if (!node || shouldReduceMotion || !inView) return;
    const controls = animate(0, end, {
      duration: duration / 1000,
      ease: "easeOut",
      onUpdate(value) {
        node.textContent = prefix + value.toFixed(decimals) + suffix;
      },
    });
    return () => controls.stop();
  }, [duration, end, decimals, prefix, suffix, inView, shouldReduceMotion]);

  const total = prefix + end.toFixed(decimals) + suffix;
  return (
    <span aria-label={total} ref={ref} className={className}>
      {total}
    </span>
  );
}

export default CountUp;