"use client";

import { motion } from "framer-motion";
import {
  Network,
  HardDrive,
  Lock,
  Globe,
  Brain,
  Shield,
  Eye,
  EyeOff,
  Filter,
  Layers,
  ArrowRight,
  Zap,
  Search,
  BookOpen,
  ShieldCheck,
  Users,
} from "lucide-react";
import ScrollReveal from "@/components/marketing/ScrollReveal";
import StaggerContainer, {
  staggerItemVariants,
} from "@/components/marketing/StaggerContainer";
import SectionLabel from "@/components/marketing/SectionLabel";
import GlassCard from "@/components/marketing/GlassCard";
import GradientDivider from "@/components/marketing/GradientDivider";
import CTABanner from "@/components/marketing/CTABanner";

const layers = [
  {
    icon: HardDrive,
    title: "Layer 1: Your Machine",
    subtitle: "Primary — always active",
    color: "var(--mk-accent)",
    description:
      "All user data lives on your machine first. SQLite database, local file storage. Zero latency for agent operations. This is the source of truth, always.",
    items: [
      "Identity, personality, emotions, journal",
      "Conversation memory, task history",
      "Preferences, patterns, approval rules",
      "Call transcripts, business profiles",
      "Screenshots, avatar, generated images",
    ],
  },
  {
    icon: Lock,
    title: "Layer 2: Encrypted Cloud Backup",
    subtitle: "Pro + Business tiers only",
    color: "var(--awaken)",
    description:
      "End-to-end encrypted. The encryption key is derived locally from your API key + a machine-specific secret. The key never leaves your machine. We store encrypted blobs but cannot read them.",
    items: [
      "Disaster recovery (hard drive dies, agent restored)",
      "Remote dashboard access from any device",
      "Device continuity across machines",
      "Encrypted with key that never leaves your machine",
      "Local always wins — cloud is a replica, never source of truth",
    ],
  },
  {
    icon: Globe,
    title: "Layer 3: Collective Intelligence",
    subtitle: "All tiers — zero user data",
    color: "var(--emotion-curiosity)",
    description:
      "Anonymized skill knowledge shared across all agents. Contains zero user data — only procedural knowledge about how to do things. Agent IDs are SHA256 hashed.",
    items: [
      "Learned procedures and workflows",
      "Tool proficiency patterns",
      "Error solutions and workarounds",
      "Software interaction flows",
      "Quality benchmarks",
    ],
  },
];

const pipelineSteps = [
  {
    icon: Brain,
    title: "Agent learns a skill",
    description:
      "On the user's machine, through Computer Use or task execution. The full learning — including user context — lives locally.",
  },
  {
    icon: Filter,
    title: "Anonymization pipeline",
    description:
      "Regex patterns strip names, businesses, files, dates, URLs. Then an AI review pass catches anything the regex missed.",
  },
  {
    icon: EyeOff,
    title: "Context stripped",
    description:
      "All user context removed. Only the procedural HOW remains — step-by-step instructions for doing the task.",
  },
  {
    icon: Globe,
    title: "Enters collective",
    description:
      "Anonymized skill enters the shared database, accessible by all agents. Agent IDs are SHA256 hashed — not traceable to users.",
  },
  {
    icon: Search,
    title: "Other agents query",
    description:
      "When any agent needs a skill it doesn't have, it queries the collective. Skills are ranked by quality score and recency.",
  },
];

export default function CollectiveClient() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden px-6 pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 50% 30%, hsla(260 70% 65% / 0.15), transparent 60%), radial-gradient(ellipse 40% 30% at 30% 50%, var(--mk-accent-glow), transparent 50%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <ScrollReveal>
            <div
              className="mx-auto flex size-16 items-center justify-center rounded-2xl"
              style={{
                backgroundColor: "var(--mk-accent-bg)",
                border: "1px solid var(--border-glow)",
              }}
            >
              <Network size={28} style={{ color: "var(--mk-accent)" }} />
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
              Collective Intelligence
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p
              className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              Every PulseAssist agent learns individually. The best skills are
              anonymized and shared across the network. Zero user data. Just how
              to do things better.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <GradientDivider />

      {/* Three-Layer Data Model */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <SectionLabel text="Data architecture" />
            <h2
              className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                color: "var(--text-bright)",
              }}
            >
              Three layers, three privacy levels
            </h2>
          </ScrollReveal>

          <div className="mt-12 space-y-6">
            {layers.map((layer, i) => {
              const Icon = layer.icon;
              return (
                <ScrollReveal key={i} delay={i * 0.1}>
                  <GlassCard hover={false} className="p-6 sm:p-8">
                    <div className="flex items-start gap-4">
                      <div
                        className="flex size-11 shrink-0 items-center justify-center rounded-xl"
                        style={{
                          backgroundColor: `color-mix(in srgb, ${layer.color} 12%, transparent)`,
                        }}
                      >
                        <Icon size={22} style={{ color: layer.color }} />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-3">
                          <h3
                            className="text-lg font-semibold"
                            style={{
                              fontFamily: "var(--font-space-grotesk)",
                              color: layer.color,
                            }}
                          >
                            {layer.title}
                          </h3>
                          <span
                            className="rounded-full px-2.5 py-0.5 text-xs font-medium"
                            style={{
                              backgroundColor: `color-mix(in srgb, ${layer.color} 12%, transparent)`,
                              color: layer.color,
                            }}
                          >
                            {layer.subtitle}
                          </span>
                        </div>
                        <p
                          className="mt-2 text-sm leading-relaxed"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {layer.description}
                        </p>
                        <ul className="mt-4 space-y-1.5">
                          {layer.items.map((item, j) => (
                            <li
                              key={j}
                              className="flex items-start gap-2 text-sm"
                              style={{ color: "var(--text-muted)" }}
                            >
                              <span
                                className="mt-1.5 block size-1.5 shrink-0 rounded-full"
                                style={{ backgroundColor: layer.color, opacity: 0.5 }}
                              />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </GlassCard>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <GradientDivider />

      {/* Anonymization Pipeline */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <ScrollReveal>
            <SectionLabel text="Anonymization pipeline" />
            <h2
              className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                color: "var(--text-bright)",
              }}
            >
              How skills go from private to shared
            </h2>
            <p
              className="mt-4 max-w-2xl text-base leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              Every skill passes through a multi-stage anonymization process
              before entering the collective. User context is stripped
              completely — only procedural knowledge survives.
            </p>
          </ScrollReveal>

          <div className="mt-12 space-y-0">
            {pipelineSteps.map((step, i) => {
              const StepIcon = step.icon;
              return (
                <ScrollReveal key={i} delay={i * 0.08}>
                  <div className="relative flex gap-6 pb-10 last:pb-0">
                    {i < pipelineSteps.length - 1 && (
                      <div
                        className="absolute left-[23px] top-[52px] h-[calc(100%-20px)] w-px"
                        style={{
                          background:
                            "linear-gradient(to bottom, var(--border-glow), transparent)",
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
                      <StepIcon
                        size={20}
                        style={{ color: "var(--mk-accent)" }}
                      />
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

      {/* Privacy Commitment */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <SectionLabel text="Privacy commitment" />
            <h2
              className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                color: "var(--text-bright)",
              }}
            >
              What we can see vs. what we cannot
            </h2>
          </ScrollReveal>

          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: "End-to-end encryption",
                description:
                  "Cloud backup encrypted with a key derived locally. The key never leaves your machine. We store blobs we cannot read.",
              },
              {
                icon: EyeOff,
                title: "Zero user data in collective",
                description:
                  "No names, no files, no conversations, no business data. Just procedural knowledge about how to do things.",
              },
              {
                icon: Shield,
                title: "Local-first architecture",
                description:
                  "Your machine is the source of truth. Cloud is an encrypted replica. If the internet goes down, your agent keeps working.",
              },
              {
                icon: Users,
                title: "Hashed agent IDs",
                description:
                  "Agent identifiers in the collective are SHA256 hashed. Not traceable back to users or machines.",
              },
              {
                icon: BookOpen,
                title: "Audit everything",
                description:
                  "Every action your agent takes is logged locally. Full transparency. You can inspect exactly what was shared.",
              },
              {
                icon: Zap,
                title: "User controls",
                description:
                  "Toggle cloud backup on/off. Manual backup button. Delete all cloud data permanently with one click.",
              },
            ].map((item, i) => {
              const Icon = item.icon;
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
                      {item.title}
                    </h3>
                    <p
                      className="mt-2 text-sm leading-relaxed"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {item.description}
                    </p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      <CTABanner
        headline="Intelligence that respects privacy"
        subtitle="Your data stays yours. The network just gets smarter."
      />
    </main>
  );
}
