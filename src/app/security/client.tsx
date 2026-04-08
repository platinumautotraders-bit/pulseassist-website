"use client";

import { motion } from "framer-motion";
import {
  Shield,
  HardDrive,
  Lock,
  Globe,
  Eye,
  ShieldCheck,
  Key,
  FileText,
  Monitor,
  Ban,
  Search,
  AlertTriangle,
  Check,
  X,
} from "lucide-react";
import ScrollReveal from "@/components/marketing/ScrollReveal";
import StaggerContainer, {
  staggerItemVariants,
} from "@/components/marketing/StaggerContainer";
import SectionLabel from "@/components/marketing/SectionLabel";
import GlassCard from "@/components/marketing/GlassCard";
import GradientDivider from "@/components/marketing/GradientDivider";
import FAQAccordion from "@/components/marketing/FAQAccordion";
import CTABanner from "@/components/marketing/CTABanner";

const dataLayers = [
  {
    icon: HardDrive,
    title: "Your Machine",
    badge: "Primary",
    color: "var(--mk-accent)",
    description:
      "All user data lives on your machine in a local SQLite database. This is the source of truth. Your agent reads and writes here for all operations. Works fully offline.",
  },
  {
    icon: Lock,
    title: "Encrypted Cloud",
    badge: "Pro/Business",
    color: "var(--awaken)",
    description:
      "End-to-end encrypted backup. The encryption key is derived locally from your API key + a machine secret. It never leaves your machine. We store encrypted blobs we literally cannot read.",
  },
  {
    icon: Globe,
    title: "Collective Skills",
    badge: "All tiers",
    color: "var(--emotion-curiosity)",
    description:
      "Anonymized procedural knowledge only. Zero user data. No names, files, conversations, or business information. Just how to do things. Agent IDs are SHA256 hashed.",
  },
];

const securityFeatures = [
  {
    icon: Key,
    title: "JWT authentication",
    description:
      "All API endpoints protected with HMAC-signed JWT tokens. 24-hour expiry with 30-day refresh tokens. WebSocket connections verified on handshake.",
  },
  {
    icon: ShieldCheck,
    title: "Rate limiting",
    description:
      "Per-IP rate limiting on all endpoints. 60 req/min general, 20/min commands, 5/5min auth attempts. Prevents abuse and brute force attacks.",
  },
  {
    icon: Ban,
    title: "Prompt injection defense",
    description:
      "Every user command scanned for injection patterns before reaching the AI. Role override attempts, instruction manipulation, and control characters detected and flagged.",
  },
  {
    icon: Monitor,
    title: "Sensitive site guardrails",
    description:
      "Computer Use checks every URL. Banking, government, and payment pages are screenshotted for your review instead of interacted with directly.",
  },
  {
    icon: FileText,
    title: "Comprehensive audit log",
    description:
      "Every security-relevant event logged: auth attempts, rate limits, injection attempts, sensitive site encounters, spending approvals, code evolution proposals.",
  },
  {
    icon: Lock,
    title: "Field-level encryption",
    description:
      "Sensitive fields (call transcripts, conversation content) encrypted at rest using Fernet symmetric encryption. Key derived via PBKDF2 with 100k iterations.",
  },
];

const comparison = [
  { feature: "Your data stored on", pulse: "Your machine", cloud: "Their servers" },
  { feature: "Cloud backup encryption", pulse: "E2E — we cannot read it", cloud: "At rest — they can read it" },
  { feature: "Personality/memory data", pulse: "Local only, never uploaded", cloud: "In the cloud, used for training" },
  { feature: "Data ownership", pulse: "You own everything", cloud: "License granted to provider" },
  { feature: "Offline functionality", pulse: "Full agent operation", cloud: "None" },
  { feature: "Audit trail", pulse: "Local, inspectable", cloud: "Provider-controlled" },
  { feature: "Data deletion", pulse: "Delete local files", cloud: "Request and hope" },
];

const faqItems = [
  {
    question: "Can PulseAssist read my cloud backup data?",
    answer:
      "No. Cloud backups are end-to-end encrypted with a key derived from your API key + a machine-specific secret. The key never leaves your machine. We store encrypted blobs that we have zero ability to decrypt.",
  },
  {
    question: "What data is shared with the collective?",
    answer:
      "Only anonymized procedural knowledge — how to do tasks, not who did them. Every skill passes through regex + AI anonymization before entering the collective. Names, businesses, files, dates, URLs are all stripped.",
  },
  {
    question: "Can my agent be tricked by prompt injection?",
    answer:
      "All user commands are scanned for injection patterns before reaching the AI brain. Flagged inputs are not blocked but marked as suspicious and handled with extra caution. Every attempt is audit-logged.",
  },
  {
    question: "Does the agent ever enter my passwords?",
    answer:
      "Never. The agent detects sensitive sites (banking, government, payment pages, password managers) and refuses to enter credentials. It screenshots the page and asks you to handle it.",
  },
  {
    question: "What happens if my machine is compromised?",
    answer:
      "The local database contains your agent's data. Sensitive fields are encrypted at rest with Fernet encryption. For maximum security, use full disk encryption on your dedicated machine.",
  },
];

export default function SecurityClient() {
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
            <div
              className="mx-auto flex size-16 items-center justify-center rounded-2xl"
              style={{
                backgroundColor: "var(--mk-accent-bg)",
                border: "1px solid var(--border-glow)",
              }}
            >
              <Shield size={28} style={{ color: "var(--mk-accent)" }} />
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
              Security & Privacy
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p
              className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              Your personal data is yours. It lives on your machine. Cloud
              backup is end-to-end encrypted — we store it but we literally
              cannot read it.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <GradientDivider />

      {/* Three-Layer Architecture */}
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
              Three layers of protection
            </h2>
          </ScrollReveal>

          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-3">
            {dataLayers.map((layer, i) => {
              const Icon = layer.icon;
              return (
                <motion.div key={i} variants={staggerItemVariants}>
                  <GlassCard className="h-full p-6">
                    <div className="flex items-center gap-3">
                      <div
                        className="flex size-10 items-center justify-center rounded-xl"
                        style={{
                          backgroundColor: `color-mix(in srgb, ${layer.color} 12%, transparent)`,
                        }}
                      >
                        <Icon size={20} style={{ color: layer.color }} />
                      </div>
                      <span
                        className="rounded-full px-2.5 py-0.5 text-xs font-medium"
                        style={{
                          backgroundColor: `color-mix(in srgb, ${layer.color} 12%, transparent)`,
                          color: layer.color,
                        }}
                      >
                        {layer.badge}
                      </span>
                    </div>
                    <h3
                      className="mt-4 text-base font-semibold"
                      style={{
                        fontFamily: "var(--font-space-grotesk)",
                        color: "var(--text-primary)",
                      }}
                    >
                      {layer.title}
                    </h3>
                    <p
                      className="mt-2 text-sm leading-relaxed"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {layer.description}
                    </p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      <GradientDivider />

      {/* Security Features */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <SectionLabel text="Security features" />
            <h2
              className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                color: "var(--text-bright)",
              }}
            >
              Defense in depth
            </h2>
          </ScrollReveal>

          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {securityFeatures.map((feature, i) => {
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

      {/* Comparison Table */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <ScrollReveal>
            <SectionLabel text="Comparison" />
            <h2
              className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                color: "var(--text-bright)",
              }}
            >
              PulseAssist vs. cloud AI assistants
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <GlassCard hover={false} className="mt-8 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                      <th
                        className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider"
                        style={{ color: "var(--text-muted)" }}
                      />
                      <th
                        className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider"
                        style={{ color: "var(--mk-accent)" }}
                      >
                        PulseAssist
                      </th>
                      <th
                        className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider"
                        style={{ color: "var(--text-muted)" }}
                      >
                        Cloud AI
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparison.map((row, i) => (
                      <tr
                        key={i}
                        style={{
                          borderBottom:
                            i < comparison.length - 1
                              ? "1px solid var(--border-subtle)"
                              : undefined,
                          backgroundColor:
                            i % 2 === 1
                              ? "hsla(220 15% 10% / 0.3)"
                              : undefined,
                        }}
                      >
                        <td
                          className="px-5 py-3 text-sm font-medium"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {row.feature}
                        </td>
                        <td
                          className="px-5 py-3 text-sm"
                          style={{ color: "var(--mk-accent)" }}
                        >
                          {row.pulse}
                        </td>
                        <td
                          className="px-5 py-3 text-sm"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {row.cloud}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          </ScrollReveal>
        </div>
      </section>

      <GradientDivider />

      {/* FAQ */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <ScrollReveal>
            <SectionLabel text="Security FAQ" />
            <h2
              className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                color: "var(--text-bright)",
              }}
            >
              Common questions
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <FAQAccordion items={faqItems} className="mt-8" />
          </ScrollReveal>
        </div>
      </section>

      <CTABanner
        headline="Security you can verify"
        subtitle="Local-first. Encrypted. Auditable. Your data, your control."
      />
    </main>
  );
}
