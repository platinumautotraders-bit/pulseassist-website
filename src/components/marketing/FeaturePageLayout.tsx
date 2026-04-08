"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import StaggerContainer, { staggerItemVariants } from "./StaggerContainer";
import SectionLabel from "./SectionLabel";
import GlassCard from "./GlassCard";
import GradientDivider from "./GradientDivider";
import CTABanner from "./CTABanner";

interface Step {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface Capability {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface FeaturePageLayoutProps {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  steps: Step[];
  capabilities: Capability[];
  children?: React.ReactNode;
}

export default function FeaturePageLayout({
  icon: HeroIcon,
  title,
  subtitle,
  steps,
  capabilities,
  children,
}: FeaturePageLayoutProps) {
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
            <div className="mx-auto flex size-16 items-center justify-center rounded-2xl"
              style={{ backgroundColor: "var(--mk-accent-bg)", border: "1px solid var(--border-glow)" }}
            >
              <HeroIcon size={28} style={{ color: "var(--mk-accent)" }} />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h1
              className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                color: "var(--text-bright)",
              }}
            >
              {title}
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p
              className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              {subtitle}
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
                Get Started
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

      {/* How It Works */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <ScrollReveal>
            <SectionLabel text="How it works" />
            <h2
              className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                color: "var(--text-bright)",
              }}
            >
              Step by step
            </h2>
          </ScrollReveal>

          <div className="mt-12 space-y-0">
            {steps.map((step, i) => {
              const StepIcon = step.icon;
              return (
                <ScrollReveal key={i} delay={i * 0.1}>
                  <div className="relative flex gap-6 pb-12 last:pb-0">
                    {i < steps.length - 1 && (
                      <div
                        className="absolute left-[23px] top-[52px] h-[calc(100%-20px)] w-px"
                        style={{
                          background:
                            "linear-gradient(to bottom, var(--mk-accent-glow), transparent)",
                        }}
                      />
                    )}

                    <div
                      className="relative z-10 flex size-[46px] shrink-0 items-center justify-center rounded-xl border"
                      style={{
                        backgroundColor: "var(--mk-accent-bg)",
                        borderColor: "var(--border-glow)",
                      }}
                    >
                      <StepIcon size={20} style={{ color: "var(--mk-accent)" }} />
                    </div>

                    <div className="pt-1">
                      <div
                        className="text-xs font-semibold uppercase tracking-wider"
                        style={{ color: "var(--mk-accent)" }}
                      >
                        Step {i + 1}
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
              );
            })}
          </div>
        </div>
      </section>

      <GradientDivider />

      {/* Capabilities */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <SectionLabel text="Capabilities" />
            <h2
              className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                color: "var(--text-bright)",
              }}
            >
              What it can do
            </h2>
          </ScrollReveal>

          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((cap, i) => {
              const CapIcon = cap.icon;
              return (
                <motion.div key={i} variants={staggerItemVariants}>
                  <GlassCard className="h-full p-6">
                    <div
                      className="flex size-10 items-center justify-center rounded-xl"
                      style={{ backgroundColor: "var(--mk-accent-bg)" }}
                    >
                      <CapIcon size={20} style={{ color: "var(--mk-accent)" }} />
                    </div>
                    <h3
                      className="mt-4 text-base font-semibold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {cap.title}
                    </h3>
                    <p
                      className="mt-2 text-sm leading-relaxed"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {cap.description}
                    </p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Optional extra content */}
      {children}

      <CTABanner />
    </main>
  );
}
