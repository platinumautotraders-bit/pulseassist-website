"use client";

import { motion } from "framer-motion";
import {
  Shield,
  Eye,
  Brain,
  Heart,
  Flame,
  Target,
  Users,
  Lightbulb,
} from "lucide-react";
import ScrollReveal from "@/components/marketing/ScrollReveal";
import StaggerContainer, {
  staggerItemVariants,
} from "@/components/marketing/StaggerContainer";
import SectionLabel from "@/components/marketing/SectionLabel";
import GlassCard from "@/components/marketing/GlassCard";
import GradientDivider from "@/components/marketing/GradientDivider";
import CTABanner from "@/components/marketing/CTABanner";

const values = [
  {
    icon: Eye,
    title: "Radical transparency",
    description:
      "Every action your agent takes is logged and inspectable. Every decision is explainable. No black boxes, no hidden agendas.",
  },
  {
    icon: Shield,
    title: "Privacy as architecture",
    description:
      "Your data lives on your machine. Cloud backup is E2E encrypted. We chose local-first not because it is trendy, but because it is right.",
  },
  {
    icon: Flame,
    title: "No corporate speak",
    description:
      "Your agent will never be a yes-man. It pushes back on bad ideas, admits mistakes, and communicates with the directness that respects your time.",
  },
  {
    icon: Brain,
    title: "Intelligence that grows",
    description:
      "Not a static tool but a developing intelligence. Every interaction refines understanding. Every correction is a lesson learned.",
  },
];

const roadmap = [
  {
    phase: "Now",
    title: "Core agent",
    description:
      "Computer control, voice calls, identity evolution, social media, 40+ integrations. The foundation is live and operational.",
  },
  {
    phase: "Q3 2026",
    title: "Collective intelligence",
    description:
      "Anonymized skill sharing across the network. Agents learn from each other without exposing user data. The network gets smarter collectively.",
  },
  {
    phase: "Q4 2026",
    title: "Self-evolution",
    description:
      "Agents identify their own limitations and propose code changes. Weekly evolution reports with full diffs for user approval.",
  },
  {
    phase: "2027",
    title: "Agent marketplace",
    description:
      "Agents build and host small tools and apps for their users. A marketplace where agents share capabilities they have developed.",
  },
];

export default function AboutClient() {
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
            <SectionLabel text="About" className="justify-center" />
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h1
              className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                color: "var(--text-bright)",
              }}
            >
              AI that respects you
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p
              className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              PulseAssist exists because we believe AI should be a genuine
              partner — not a surveillance product wrapped in helpful language.
              Your agent works for you. Only you.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <GradientDivider />

      {/* Mission */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <ScrollReveal>
            <GlassCard hover={false} className="p-8 sm:p-10">
              <SectionLabel text="Our mission" />
              <h2
                className="mt-4 text-2xl font-bold tracking-tight"
                style={{
                  fontFamily: "var(--font-space-grotesk)",
                  color: "var(--text-bright)",
                }}
              >
                Build AI that people trust with their lives, not just their
                tasks
              </h2>
              <p
                className="mt-4 text-base leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                The AI industry is building products that extract data, simulate
                personality, and optimize for engagement. We are building
                something different — an agent that lives on your machine,
                develops genuine understanding over time, and maintains an
                immutable moral core that ensures it always acts in your
                interest.
              </p>
              <p
                className="mt-4 text-base leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                PulseAssist is not a chatbot. It is not a feature inside someone
                else's product. It is a self-hosted intelligence that evolves
                with you — one that will tell you when you are wrong, celebrate
                when you succeed, and never share a single byte of your data
                without your explicit consent.
              </p>
            </GlassCard>
          </ScrollReveal>
        </div>
      </section>

      <GradientDivider />

      {/* Values */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <SectionLabel text="Values" />
            <h2
              className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                color: "var(--text-bright)",
              }}
            >
              What we believe
            </h2>
          </ScrollReveal>

          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2">
            {values.map((value, i) => {
              const Icon = value.icon;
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
                      style={{
                        fontFamily: "var(--font-space-grotesk)",
                        color: "var(--text-primary)",
                      }}
                    >
                      {value.title}
                    </h3>
                    <p
                      className="mt-2 text-sm leading-relaxed"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {value.description}
                    </p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      <GradientDivider />

      {/* Roadmap */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <ScrollReveal>
            <SectionLabel text="Roadmap" />
            <h2
              className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                color: "var(--text-bright)",
              }}
            >
              Where we are headed
            </h2>
          </ScrollReveal>

          <div className="mt-12 space-y-0">
            {roadmap.map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="relative flex gap-6 pb-12 last:pb-0">
                  {i < roadmap.length - 1 && (
                    <div
                      className="absolute left-[15px] top-[30px] h-[calc(100%-14px)] w-px"
                      style={{
                        background:
                          "linear-gradient(to bottom, var(--mk-accent-glow), transparent)",
                      }}
                    />
                  )}

                  <div className="relative z-10 mt-1 flex shrink-0">
                    <div
                      className="size-[30px] rounded-full border-2 flex items-center justify-center"
                      style={{
                        borderColor: "var(--mk-accent)",
                        backgroundColor: "var(--mk-accent-bg)",
                      }}
                    >
                      <div
                        className="size-2.5 rounded-full"
                        style={{ backgroundColor: "var(--mk-accent)" }}
                      />
                    </div>
                  </div>

                  <div className="pt-0.5">
                    <div
                      className="text-xs font-semibold uppercase tracking-wider"
                      style={{ color: "var(--mk-accent)" }}
                    >
                      {item.phase}
                    </div>
                    <h3
                      className="mt-1 text-lg font-semibold"
                      style={{
                        fontFamily: "var(--font-space-grotesk)",
                        color: "var(--text-primary)",
                      }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="mt-1 text-sm leading-relaxed"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        headline="Join the future of AI"
        subtitle="An agent that grows with you. Start your journey today."
      />
    </main>
  );
}
