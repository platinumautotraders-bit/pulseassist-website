"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Check,
  X,
  Zap,
  Phone,
  Image,
  FileText,
  Monitor,
  Brain,
  Mic,
  Wrench,
  Sparkles,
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
import { cn } from "@/lib/utils";

const tiers = [
  {
    name: "Starter",
    monthlyPrice: 99,
    annualPrice: 79,
    credits: 500,
    overage: "$0.40",
    highlight: false,
    description: "For individuals getting started with an AI agent.",
    features: [
      "500 credits/month",
      "Full computer control",
      "Identity evolution",
      "Nightly journal",
      "Local data storage",
      "Collective intelligence (read)",
      "Web dashboard (local)",
    ],
    missing: [
      "Cloud backup",
      "Remote dashboard access",
      "Hosted apps",
    ],
  },
  {
    name: "Pro",
    monthlyPrice: 249,
    annualPrice: 199,
    credits: 2000,
    overage: "$0.30",
    highlight: true,
    description: "For professionals who rely on their agent daily.",
    features: [
      "2,000 credits/month",
      "Everything in Starter",
      "Encrypted cloud backup",
      "Remote dashboard access",
      "2 hosted apps",
      "Collective intelligence (read + write)",
      "Priority support",
    ],
    missing: [],
  },
  {
    name: "Business",
    monthlyPrice: 499,
    annualPrice: 399,
    credits: 6000,
    overage: "$0.20",
    highlight: false,
    description: "For teams and power users with heavy workloads.",
    features: [
      "6,000 credits/month",
      "Everything in Pro",
      "10 hosted apps",
      "Priority collective access",
      "Lowest overage rate",
      "Dedicated support",
      "Custom integrations",
    ],
    missing: [],
  },
];

const creditCosts = [
  { action: "Standard AI task", cost: 1, icon: Zap },
  { action: "Complex reasoning (Opus)", cost: 3, icon: Brain },
  { action: "Phone call", cost: "5/min", icon: Phone },
  { action: "Voice transcription", cost: "2/min", icon: Mic },
  { action: "Image generation", cost: 4, icon: Image },
  { action: "Content generation", cost: 2, icon: FileText },
  { action: "Computer Use", cost: "2/min", icon: Monitor },
  { action: "App build", cost: "50-150", icon: Wrench },
  { action: "Learning session", cost: "10/hr", icon: Sparkles },
];

const comparisonFeatures = [
  { feature: "Credits included", starter: "500", pro: "2,000", business: "6,000" },
  { feature: "Overage rate", starter: "$0.40", pro: "$0.30", business: "$0.20" },
  { feature: "Computer control", starter: true, pro: true, business: true },
  { feature: "Voice calls", starter: true, pro: true, business: true },
  { feature: "Identity evolution", starter: true, pro: true, business: true },
  { feature: "Nightly journal", starter: true, pro: true, business: true },
  { feature: "40+ integrations", starter: true, pro: true, business: true },
  { feature: "Local data storage", starter: true, pro: true, business: true },
  { feature: "Cloud backup (E2E encrypted)", starter: false, pro: true, business: true },
  { feature: "Remote dashboard", starter: false, pro: true, business: true },
  { feature: "Hosted apps", starter: "0", pro: "2", business: "10" },
  { feature: "Collective (read)", starter: true, pro: true, business: true },
  { feature: "Collective (contribute)", starter: false, pro: true, business: true },
  { feature: "Priority collective", starter: false, pro: false, business: true },
  { feature: "Priority support", starter: false, pro: true, business: true },
];

const faqItems = [
  {
    question: "What is a credit?",
    answer:
      "Credits are the universal unit for all PulseAssist actions. Different tasks cost different amounts — a standard AI task costs 1 credit, a phone call costs 5 credits per minute, image generation costs 4 credits. This keeps pricing simple and predictable.",
  },
  {
    question: "What happens when I run out of credits?",
    answer:
      "You can continue using PulseAssist at your tier's overage rate. Starter: $0.40/credit, Pro: $0.30/credit, Business: $0.20/credit. Your agent will notify you when credits are running low and suggest an upgrade if the overage rate makes it worthwhile.",
  },
  {
    question: "Can I upgrade or downgrade my plan?",
    answer:
      "Yes. Upgrades take effect immediately with prorated charges. Downgrades take effect at the next billing cycle. Your agent's identity, journal, and all data are preserved across plan changes.",
  },
  {
    question: "How do I get started?",
    answer:
      "Pick a plan, sign up, and your agent goes live immediately. Full access to all features in your selected tier from day one.",
  },
  {
    question: "What happens to my agent if I cancel?",
    answer:
      "Your agent's identity, journal, and all data remain on your local machine forever. Cloud backups (Pro/Business) are retained for 30 days after cancellation. You can re-subscribe anytime and pick up where you left off — your agent remembers everything.",
  },
  {
    question: "Do unused credits roll over?",
    answer:
      "Credits reset each billing cycle and do not roll over. This keeps pricing straightforward and lets us offer the lowest possible rates per credit.",
  },
  {
    question: "Can I buy extra credits without upgrading?",
    answer:
      "Overage credits are charged automatically at your tier's rate. If you consistently exceed your included credits, your agent will recommend upgrading — the math almost always favors the next tier.",
  },
];

export default function PricingClient() {
  const [annual, setAnnual] = useState(false);

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden px-6 pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% 30%, var(--mk-accent-glow), transparent 70%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <ScrollReveal>
            <SectionLabel text="Pricing" className="justify-center" />
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h1
              className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                color: "var(--text-bright)",
              }}
            >
              Simple, credit-based pricing
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p
              className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              One credit system for all actions. No surprise charges. Pick a plan
              and your agent goes live instantly.
            </p>
          </ScrollReveal>

          {/* Toggle */}
          <ScrollReveal delay={0.3}>
            <div className="mt-8 flex items-center justify-center gap-4">
              <span
                className="text-sm font-medium"
                style={{
                  color: !annual
                    ? "var(--text-primary)"
                    : "var(--text-muted)",
                }}
              >
                Monthly
              </span>
              <button
                onClick={() => setAnnual(!annual)}
                className="relative h-7 w-12 rounded-full transition-colors duration-200"
                style={{
                  backgroundColor: annual
                    ? "var(--mk-accent)"
                    : "var(--bg-elevated)",
                }}
                aria-label="Toggle annual billing"
              >
                <motion.div
                  className="absolute top-0.5 size-6 rounded-full"
                  style={{ backgroundColor: "var(--text-bright)" }}
                  animate={{ left: annual ? 22 : 2 }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              </button>
              <span
                className="text-sm font-medium"
                style={{
                  color: annual
                    ? "var(--text-primary)"
                    : "var(--text-muted)",
                }}
              >
                Annual
                <span
                  className="ml-1.5 rounded-full px-2 py-0.5 text-xs font-semibold"
                  style={{
                    backgroundColor: "var(--mk-accent-bg)",
                    color: "var(--mk-accent)",
                  }}
                >
                  Save 20%
                </span>
              </span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Tier Cards */}
      <section className="px-6 pb-24">
        <StaggerContainer className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-3">
          {tiers.map((tier) => {
            const price = annual ? tier.annualPrice : tier.monthlyPrice;
            return (
              <motion.div key={tier.name} variants={staggerItemVariants}>
                <GlassCard
                  className={cn(
                    "relative flex h-full flex-col p-6 sm:p-8",
                    tier.highlight &&
                      "ring-1"
                  )}
                  glowColor={tier.highlight ? "var(--mk-accent)" : undefined}
                  hover={false}
                >
                  {tier.highlight && (
                    <div
                      className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-xs font-semibold"
                      style={{
                        backgroundColor: "var(--mk-accent)",
                        color: "var(--bg-void)",
                      }}
                    >
                      Most popular
                    </div>
                  )}

                  <h3
                    className="text-lg font-semibold"
                    style={{
                      fontFamily: "var(--font-space-grotesk)",
                      color: "var(--text-primary)",
                    }}
                  >
                    {tier.name}
                  </h3>

                  <p
                    className="mt-1 text-sm"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {tier.description}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1">
                    <span
                      className="text-4xl font-bold"
                      style={{
                        fontFamily: "var(--font-jetbrains-mono)",
                        color: "var(--text-bright)",
                      }}
                    >
                      ${price}
                    </span>
                    <span
                      className="text-sm"
                      style={{ color: "var(--text-muted)" }}
                    >
                      /month
                    </span>
                  </div>

                  <div
                    className="mt-1 text-xs"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {tier.credits.toLocaleString()} credits included
                    <span className="mx-1.5">·</span>
                    Overage {tier.overage}/credit
                  </div>

                  <Link
                    href="https://app.pulseassist.ai/login"
                    className={cn(
                      "mt-6 flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-200 hover:scale-105"
                    )}
                    style={
                      tier.highlight
                        ? {
                            backgroundColor: "var(--mk-accent)",
                            color: "var(--bg-void)",
                            boxShadow: "0 0 24px var(--mk-accent-glow)",
                          }
                        : {
                            backgroundColor: "var(--bg-elevated)",
                            color: "var(--text-primary)",
                            border: "1px solid var(--border-subtle)",
                          }
                    }
                  >
                    Get Started
                  </Link>

                  <div
                    className="mt-6 h-px w-full"
                    style={{ backgroundColor: "var(--border-subtle)" }}
                  />

                  <ul className="mt-6 flex-1 space-y-3">
                    {tier.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <Check
                          size={16}
                          className="mt-0.5 shrink-0"
                          style={{ color: "var(--mk-accent)" }}
                        />
                        <span
                          className="text-sm"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {f}
                        </span>
                      </li>
                    ))}
                    {tier.missing.map((f, i) => (
                      <li key={`m-${i}`} className="flex items-start gap-2.5">
                        <X
                          size={16}
                          className="mt-0.5 shrink-0"
                          style={{ color: "var(--text-muted)", opacity: 0.5 }}
                        />
                        <span
                          className="text-sm"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.div>
            );
          })}
        </StaggerContainer>
      </section>

      <GradientDivider />

      {/* Credit Costs */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <ScrollReveal>
            <SectionLabel text="Credit costs" />
            <h2
              className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                color: "var(--text-bright)",
              }}
            >
              What costs what
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <GlassCard hover={false} className="mt-8 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                      <th
                        className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider"
                        style={{ color: "var(--text-muted)" }}
                      >
                        Action
                      </th>
                      <th
                        className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider"
                        style={{ color: "var(--text-muted)" }}
                      >
                        Credits
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {creditCosts.map((item, i) => {
                      const Icon = item.icon;
                      return (
                        <tr
                          key={i}
                          style={{
                            borderBottom:
                              i < creditCosts.length - 1
                                ? "1px solid var(--border-subtle)"
                                : undefined,
                          }}
                        >
                          <td className="flex items-center gap-3 px-6 py-3">
                            <Icon
                              size={16}
                              style={{ color: "var(--mk-accent)", opacity: 0.7 }}
                            />
                            <span
                              className="text-sm"
                              style={{ color: "var(--text-primary)" }}
                            >
                              {item.action}
                            </span>
                          </td>
                          <td
                            className="px-6 py-3 text-right text-sm font-medium"
                            style={{
                              fontFamily: "var(--font-jetbrains-mono)",
                              color: "var(--text-secondary)",
                            }}
                          >
                            {item.cost}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          </ScrollReveal>
        </div>
      </section>

      <GradientDivider />

      {/* Comparison Table */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <ScrollReveal>
            <SectionLabel text="Compare plans" />
            <h2
              className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                color: "var(--text-bright)",
              }}
            >
              Full feature comparison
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
                      >
                        Feature
                      </th>
                      {["Starter", "Pro", "Business"].map((t) => (
                        <th
                          key={t}
                          className="px-5 py-3 text-center text-xs font-semibold uppercase tracking-wider"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {t}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonFeatures.map((row, i) => (
                      <tr
                        key={i}
                        style={{
                          borderBottom:
                            i < comparisonFeatures.length - 1
                              ? "1px solid var(--border-subtle)"
                              : undefined,
                          backgroundColor:
                            i % 2 === 1
                              ? "hsla(220 15% 10% / 0.3)"
                              : undefined,
                        }}
                      >
                        <td
                          className="px-5 py-3 text-sm"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {row.feature}
                        </td>
                        {(["starter", "pro", "business"] as const).map(
                          (tier) => {
                            const val = row[tier];
                            return (
                              <td
                                key={tier}
                                className="px-5 py-3 text-center text-sm"
                              >
                                {typeof val === "boolean" ? (
                                  val ? (
                                    <Check
                                      size={16}
                                      className="mx-auto"
                                      style={{ color: "var(--mk-accent)" }}
                                    />
                                  ) : (
                                    <X
                                      size={16}
                                      className="mx-auto"
                                      style={{
                                        color: "var(--text-muted)",
                                        opacity: 0.4,
                                      }}
                                    />
                                  )
                                ) : (
                                  <span
                                    style={{
                                      fontFamily: "var(--font-jetbrains-mono)",
                                      color: "var(--text-secondary)",
                                    }}
                                  >
                                    {val}
                                  </span>
                                )}
                              </td>
                            );
                          }
                        )}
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
            <SectionLabel text="FAQ" />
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
        headline="Ready to grow with your AI?"
        subtitle="Pick a plan and your agent goes live today."
      />
    </main>
  );
}
