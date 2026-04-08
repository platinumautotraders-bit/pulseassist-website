"use client";

import { Suspense, useRef, useCallback } from "react";
import dynamic from "next/dynamic";

const HeroBrainCanvas = dynamic(() => import("./HeroBrainCanvas"), {
  ssr: false,
});

export default function HeroBrain() {
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseRef.current = {
      x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
      y: -((e.clientY - rect.top) / rect.height) * 2 + 1,
    };
  }, []);

  return (
    <div
      className="absolute inset-0"
      onMouseMove={onMouseMove}
      style={{
        background:
          "radial-gradient(ellipse at 50% 40%, hsla(175, 50%, 15%, 0.15) 0%, transparent 60%)",
      }}
    >
      <Suspense fallback={null}>
        <HeroBrainCanvas mouseRef={mouseRef} />
      </Suspense>
    </div>
  );
}
