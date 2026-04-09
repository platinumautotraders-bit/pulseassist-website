"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { UseCaseData } from "@/lib/use-case-data";
import ScrollReveal from "./ScrollReveal";
import StaggerContainer, { staggerItemVariants } from "./StaggerContainer";
import SectionLabel from "./SectionLabel";
import GlassCard from "./GlassCard";
import GradientDivider from "./GradientDivider";
import CTABanner from "./CTABanner";
import { cn } from "@/lib/utils";

interface UseCasePageProps {
  data: UseCaseData;
}

export default function UseCasePage({ data }: UseCasePageProps) {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden px-6 pt-32 pb-20 sm:pt-40 sm:pb-28">
        {/* Gradient background */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 80% 60% at 50% 30%, ${data.gradientFrom}15, transparent 70%)`,
          }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 60% 40% at 70% 40%, ${data.gradientTo}10, transparent 60%)`,
          }}
        />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <ScrollReveal>
            <SectionLabel text={data.title} className="justify-center" />
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h1
              className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                color: "var(--text-bright)",
              }}
            >
              {data.headline}
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p
              className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              {data.subtitle}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="https://app.pulseassist.ai/login"
                className="inline-flex items-center rounded-full px-8 py-3 text-sm font-semibold transition-all duration-200 hover:scale-105"
                style={{
                  backgroundColor: "var(--mk-accent)",
                  color: "var(--bg-void)",
                  boxShadow: "0 0 24px var(--mk-accent-glow)",
                }}
              >
                {data.cta}
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center rounded-full border px-8 py-3 text-sm font-medium transition-colors duration-200"
                style={{
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-secondary)",
                }}
              >
                View pricing
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <GradientDivider />

      {/* Pain Points */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <SectionLabel text="The problem" />
            <h2
              className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                color: "var(--text-bright)",
              }}
            >
              Sound familiar?
            </h2>
          </ScrollReveal>

          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-3">
            {data.painPoints.map((point, i) => (
              <motion.div key={i} variants={staggerItemVariants}>
                <GlassCard className="h-full p-6">
                  <div
                    className="mb-1 text-2xl font-bold"
                    style={{
                      fontFamily: "var(--font-jetbrains-mono)",
                      color: data.gradientFrom,
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3
                    className="mt-3 text-base font-semibold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {point.title}
                  </h3>
                  <p
                    className="mt-2 text-sm leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {point.description}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <GradientDivider />

      {/* Solutions / Features */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <SectionLabel text="The solution" />
            <h2
              className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                color: "var(--text-bright)",
              }}
            >
              What PulseAssist delivers
            </h2>
          </ScrollReveal>

          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div key={i} variants={staggerItemVariants}>
                  <GlassCard className="h-full p-6">
                    <div
                      className="flex size-10 items-center justify-center rounded-xl"
                      style={{ backgroundColor: "var(--mk-accent-bg)" }}
                    >
                      <Icon
                        size={20}
                        style={{ color: "var(--mk-accent)" }}
                      />
                    </div>
                    <h3
                      className="mt-4 text-base font-semibold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {feature.title}
                    </h3>
                    <p
                      className="mt-2 text-sm leading-relaxed"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {feature.description}
                    </p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      <GradientDivider />

      {/* Timeline */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <ScrollReveal>
            <SectionLabel text="Your journey" />
            <h2
              className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                color: "var(--text-bright)",
              }}
            >
              How it unfolds
            </h2>
          </ScrollReveal>

          <div className="mt-12 space-y-0">
            {data.timeline.map((step, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="relative flex gap-6 pb-12 last:pb-0">
                  {/* Vertical line */}
                  {i < data.timeline.length - 1 && (
                    <div
                      className="absolute left-[15px] top-[30px] h-[calc(100%-14px)] w-px"
                      style={{
                        background: `linear-gradient(to bottom, ${data.gradientFrom}40, transparent)`,
                      }}
                    />
                  )}

                  {/* Dot */}
                  <div className="relative z-10 mt-1 flex shrink-0">
                    <div
                      className="size-[30px] rounded-full border-2 flex items-center justify-center"
                      style={{
                        borderColor: data.gradientFrom,
                        backgroundColor: `${data.gradientFrom}15`,
                      }}
                    >
                      <div
                        className="size-2.5 rounded-full"
                        style={{ backgroundColor: data.gradientFrom }}
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="pt-0.5">
                    <div
                      className="text-xs font-semibold uppercase tracking-wider"
                      style={{ color: data.gradientFrom }}
                    >
                      {step.day}
                    </div>
                    <h3
                      className="mt-1 text-lg font-semibold"
                      style={{
                        fontFamily: "var(--font-space-grotesk)",
                        color: "var(--text-primary)",
                      }}
                    >
                      {step.title}
                    </h3>
                    <p
                      className="mt-1 text-sm leading-relaxed"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        headline={`Ready to get started?`}
        subtitle="Your AI is waiting. Start building something extraordinary."
        buttonText={data.cta}
      />
    </main>
  );
}
