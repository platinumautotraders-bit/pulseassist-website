"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  label: string;
  className?: string;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export default function AnimatedCounter({
  target,
  suffix = "",
  prefix = "",
  duration = 1200,
  label,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [value, setValue] = useState(0);
  const hasAnimated = useRef(false);

  const animate = useCallback(() => {
    if (hasAnimated.current) return;
    hasAnimated.current = true;

    const start = performance.now();

    function tick(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);
      setValue(Math.round(eased * target));

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }

    requestAnimationFrame(tick);
  }, [target, duration]);

  useEffect(() => {
    if (inView) animate();
  }, [inView, animate]);

  return (
    <div ref={ref} className={cn("text-center", className)}>
      <div
        className="text-3xl font-bold tracking-tight"
        style={{
          fontFamily: "var(--font-jetbrains-mono)",
          color: "var(--text-bright)",
        }}
      >
        {prefix}
        {value.toLocaleString()}
        {suffix}
      </div>
      <div
        className="mt-1 text-sm"
        style={{
          fontFamily: "var(--font-dm-sans)",
          color: "var(--text-secondary)",
        }}
      >
        {label}
      </div>
    </div>
  );
}
