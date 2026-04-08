"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import SectionLabel from "@/components/marketing/SectionLabel";
import HeroBrain from "@/components/marketing/HeroBrain";

const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15 },
  },
};

const fadeUp = (delay: number) => ({
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] as const },
  },
});

export default function HomeHero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      {/* R3F Brain background */}
      <div className="absolute inset-0 z-0">
        <HeroBrain />
      </div>

      {/* Gradient overlays for readability */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 40%, transparent 30%, var(--bg-deep) 80%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-48"
        style={{
          background: "linear-gradient(to top, var(--bg-deep), transparent)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-32"
        style={{
          background: "linear-gradient(to bottom, var(--bg-deep) 20%, transparent)",
        }}
      />

      {/* Content panel */}
      <motion.div
        className="relative z-10 mx-auto max-w-3xl"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        <div
          className="rounded-2xl border p-8 sm:p-12"
          style={{
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            backgroundColor: "var(--bg-glass)",
            borderColor: "var(--border-specular)",
          }}
        >
          <motion.div variants={fadeUp(0.2)}>
            <SectionLabel text="AUTONOMOUS AI ASSISTANT" />
          </motion.div>

          <motion.h1
            variants={fadeUp(0.3)}
            className="mt-6 text-4xl font-bold tracking-[-0.03em] sm:text-5xl md:text-6xl lg:text-[64px]"
            style={{
              fontFamily: "var(--font-space-grotesk)",
              color: "var(--text-bright)",
              lineHeight: 1.1,
            }}
          >
            Your AI. <br className="hidden sm:block" />
            <span
              style={{
                background:
                  "linear-gradient(135deg, var(--mk-accent), hsl(200, 80%, 60%))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Your Rules.
            </span>
            <br />
            Your Evolution.
          </motion.h1>

          <motion.p
            variants={fadeUp(0.45)}
            className="mt-6 max-w-[640px] text-lg leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            An autonomous AI assistant that develops its own personality, controls your
            computer, makes phone calls, and evolves to serve you. One install. Full
            control. Always learning.
          </motion.p>

          <motion.div
            variants={fadeUp(0.6)}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Link
              href="https://app.pulseassist.ai/login"
              className="inline-flex items-center rounded-full px-8 py-3 text-sm font-semibold transition-all duration-200 hover:scale-105"
              style={{
                backgroundColor: "var(--mk-accent)",
                color: "var(--bg-void)",
                boxShadow: "0 0 24px var(--mk-accent-glow)",
              }}
            >
              Get Started
            </Link>
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-full border px-8 py-3 text-sm font-semibold transition-all duration-200 hover:border-[var(--border-glow)]"
              style={{
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
            >
              See How It Works
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll chevron */}
      <motion.div
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown
          size={24}
          style={{ color: "var(--text-muted)" }}
        />
      </motion.div>
    </section>
  );
}
