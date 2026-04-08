"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glowColor?: string;
}

export default function GlassCard({
  children,
  className,
  hover = true,
  glowColor,
}: GlassCardProps) {
  return (
    <motion.div
      className={cn(
        "rounded-2xl border border-[var(--border-subtle)] border-t-[var(--border-specular)] backdrop-blur-[16px]",
        className
      )}
      style={{
        backgroundColor: "var(--bg-glass)",
      }}
      whileHover={
        hover
          ? {
              scale: 1.01,
              borderColor: glowColor ?? "var(--border-glow)",
            }
          : undefined
      }
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
