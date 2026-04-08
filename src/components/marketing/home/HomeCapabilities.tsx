"use client";

import { Monitor, Phone, Share2, Brain, Heart, RefreshCw } from "lucide-react";
import SectionLabel from "@/components/marketing/SectionLabel";
import GlassCard from "@/components/marketing/GlassCard";
import StaggerContainer, {
  staggerItemVariants,
} from "@/components/marketing/StaggerContainer";
import ScrollReveal from "@/components/marketing/ScrollReveal";
import { motion } from "framer-motion";

const capabilities = [
  {
    icon: Monitor,
    title: "Computer Control",
    desc: "See the screen, move the mouse, type, browse, fill forms, and click buttons. Full desktop autonomy via Anthropic Computer Use.",
    color: "hsl(175, 75%, 55%)",
  },
  {
    icon: Phone,
    title: "Voice Calls",
    desc: "Make and receive AI-powered phone calls with accent-matched voices and dynamic mid-call reasoning.",
    color: "hsl(210, 75%, 60%)",
  },
  {
    icon: Share2,
    title: "Social Media",
    desc: "Generate AI images and copy, schedule posts, and publish across platforms via intelligent browser automation.",
    color: "hsl(260, 70%, 65%)",
  },
  {
    icon: Brain,
    title: "Learning Engine",
    desc: "Observes your behavior, builds a preference model, and delivers research-backed suggestions that improve over time.",
    color: "hsl(145, 65%, 50%)",
  },
  {
    icon: Heart,
    title: "Identity & Emotion",
    desc: "Evolving personality, emotional awareness, nightly journal reflections, and a self-chosen name and appearance.",
    color: "hsl(38, 90%, 58%)",
  },
  {
    icon: RefreshCw,
    title: "Self-Evolution",
    desc: "Identifies its own limitations weekly, proposes code improvements, and evolves its capabilities with your approval.",
    color: "hsl(0, 70%, 55%)",
  },
];

export default function HomeCapabilities() {
  return (
    <section
      id="features"
      className="relative px-6 py-24 sm:py-32"
      style={{ backgroundColor: "var(--bg-deep)" }}
    >
      {/* Dot grid background */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--text-muted) 0.5px, transparent 0.5px)",
          backgroundSize: "40px 40px",
          opacity: 0.03,
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        <ScrollReveal>
          <SectionLabel text="CAPABILITIES" />
          <h2
            className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
            style={{
              fontFamily: "var(--font-space-grotesk)",
              color: "var(--text-bright)",
            }}
          >
            Everything your AI can do
          </h2>
        </ScrollReveal>

        <StaggerContainer
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          stagger={0.06}
        >
          {capabilities.map((cap) => (
            <motion.div key={cap.title} variants={staggerItemVariants}>
              <GlassCard className="relative overflow-hidden p-6" glowColor={cap.color}>
                {/* Colored left border */}
                <div
                  className="absolute left-0 top-0 h-full w-1 rounded-l-2xl"
                  style={{ backgroundColor: cap.color }}
                />

                <div className="flex items-start gap-4 pl-3">
                  <div
                    className="flex size-12 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: "var(--mk-accent-bg)" }}
                  >
                    <cap.icon size={22} style={{ color: cap.color }} />
                  </div>

                  <div>
                    <h3
                      className="text-xl font-semibold"
                      style={{
                        fontFamily: "var(--font-space-grotesk)",
                        color: "var(--text-bright)",
                        fontSize: "20px",
                        fontWeight: 600,
                      }}
                    >
                      {cap.title}
                    </h3>
                    <p
                      className="mt-2 text-base leading-relaxed"
                      style={{
                        fontFamily: "var(--font-dm-sans)",
                        color: "var(--text-secondary)",
                        fontSize: "16px",
                      }}
                    >
                      {cap.desc}
                    </p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
