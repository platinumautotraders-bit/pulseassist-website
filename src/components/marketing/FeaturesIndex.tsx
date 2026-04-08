"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Monitor,
  Phone,
  Share2,
  Fingerprint,
  Network,
  ArrowRight,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import StaggerContainer, { staggerItemVariants } from "./StaggerContainer";
import SectionLabel from "./SectionLabel";
import GlassCard from "./GlassCard";
import CTABanner from "./CTABanner";

const features = [
  {
    icon: Monitor,
    title: "Computer Control",
    description:
      "Full screen, mouse, and keyboard control via Anthropic Computer Use. Your agent sees what you see and can operate any software.",
    href: "/features/computer-control",
  },
  {
    icon: Phone,
    title: "Voice Calls",
    description:
      "AI-powered phone calls with accent-matched voice, dynamic mid-call responses, and full transcription.",
    href: "/features/voice-calls",
  },
  {
    icon: Share2,
    title: "Social Media",
    description:
      "AI-generated content, multi-platform scheduling, and autonomous posting. A full content pipeline.",
    href: "/features/social-media",
  },
  {
    icon: Fingerprint,
    title: "Identity & Emotions",
    description:
      "An evolving personality with emotional awareness, nightly journal entries, and a cinematic identity claim moment.",
    href: "/features/identity",
  },
  {
    icon: Network,
    title: "Collective Intelligence",
    description:
      "Anonymized skill sharing across all agents. Zero user data. Just how to do things better.",
    href: "/features/collective",
  },
];

export default function FeaturesIndex() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden px-6 pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% 30%, var(--mk-accent-glow), transparent 70%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <ScrollReveal>
            <SectionLabel text="Features" className="justify-center" />
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h1
              className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                color: "var(--text-bright)",
              }}
            >
              Everything your AI can do
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p
              className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              PulseAssist is not a single feature — it is an autonomous agent with
              a full toolkit. Explore each capability in depth.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-5xl">
          <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <motion.div key={feature.href} variants={staggerItemVariants}>
                  <Link href={feature.href} className="block h-full">
                    <GlassCard className="group flex h-full flex-col p-6">
                      <div
                        className="flex size-12 items-center justify-center rounded-xl"
                        style={{ backgroundColor: "var(--mk-accent-bg)" }}
                      >
                        <Icon
                          size={22}
                          style={{ color: "var(--mk-accent)" }}
                        />
                      </div>
                      <h3
                        className="mt-4 text-lg font-semibold"
                        style={{
                          fontFamily: "var(--font-space-grotesk)",
                          color: "var(--text-primary)",
                        }}
                      >
                        {feature.title}
                      </h3>
                      <p
                        className="mt-2 flex-1 text-sm leading-relaxed"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {feature.description}
                      </p>
                      <span
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
                        style={{ color: "var(--mk-accent)" }}
                      >
                        Learn more
                        <ArrowRight
                          size={14}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </span>
                    </GlassCard>
                  </Link>
                </motion.div>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      <CTABanner />
    </main>
  );
}
