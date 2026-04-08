"use client";

import { cn } from "@/lib/utils";

interface SectionLabelProps {
  text: string;
  className?: string;
}

export default function SectionLabel({ text, className }: SectionLabelProps) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <span
        className="block size-1 rounded-full animate-pulse"
        style={{
          backgroundColor: "var(--mk-accent)",
          boxShadow: "0 0 8px var(--mk-accent-glow), 0 0 16px var(--mk-accent-glow)",
        }}
      />
      <span
        className="text-xs font-semibold uppercase"
        style={{
          letterSpacing: "0.1em",
          color: "var(--mk-accent)",
        }}
      >
        {text}
      </span>
    </div>
  );
}
