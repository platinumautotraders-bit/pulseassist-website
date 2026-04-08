"use client";

import { Check } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import SectionLabel from "@/components/marketing/SectionLabel";
import GlassCard from "@/components/marketing/GlassCard";
import StaggerContainer, {
  staggerItemVariants,
} from "@/components/marketing/StaggerContainer";
import ScrollReveal from "@/components/marketing/ScrollReveal";

const tiers = [
  {
    name: "Starter",
    price: 99,
    credits: "500",
    features: [
      "500 credits included",
      "Full computer control",
      "Local data storage",
      "40+ integrations",
      "Identity evolution",
      "Read-only collective skills",
    ],
    popular: false,
  },
  {
    name: "Pro",
    price: 249,
    credits: "2,000",
    features: [
      "2,000 credits included",
      "Everything in Starter",
      "Encrypted cloud backup",
      "Remote dashboard access",
      "Disaster recovery",
      "2 hosted apps",
      "Contribute to collective",
    ],
    popular: true,
  },
  {
    name: "Business",
    price: 499,
    credits: "6,000",
    features: [
      "6,000 credits included",
      "Everything in Pro",
      "10 hosted apps",
      "Priority collective access",
      "Lowest overage rate",
      "Dedicated support",
    ],
    popular: false,
  },
];

export default function HomePricing() {
  return (
    <section className="px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <div className="text-center">
            <SectionLabel text="PRICING" className="justify-center" />
            <h2
              className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                color: "var(--text-bright)",
              }}
            >
              Simple, transparent pricing
            </h2>
            <p
              className="mt-4 text-lg"
              style={{ color: "var(--text-secondary)" }}
            >
              Base subscription plus usage credits. No hidden fees.
            </p>
          </div>
        </ScrollReveal>

        <StaggerContainer
          className="mt-14 grid gap-6 sm:grid-cols-3"
          stagger={0.08}
        >
          {tiers.map((tier) => (
            <motion.div key={tier.name} variants={staggerItemVariants}>
              <GlassCard
                className={`relative flex flex-col overflow-hidden p-6 sm:p-8 ${
                  tier.popular ? "border-[var(--border-glow)]" : ""
                }`}
                glowColor={tier.popular ? "var(--mk-accent)" : undefined}
              >
                {/* Popular badge */}
                {tier.popular && (
                  <div
                    className="absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-semibold"
                    style={{
                      backgroundColor: "var(--mk-accent-bg)",
                      color: "var(--mk-accent)",
                      border: "1px solid var(--border-glow)",
                    }}
                  >
                    Most Popular
                  </div>
                )}

                {/* Glow bar for popular */}
                {tier.popular && (
                  <div
                    className="absolute inset-x-0 top-0 h-px"
                    style={{
                      background:
                        "linear-gradient(to right, transparent, var(--mk-accent), transparent)",
                    }}
                  />
                )}

                <h3
                  className="text-lg font-semibold"
                  style={{
                    fontFamily: "var(--font-space-grotesk)",
                    color: "var(--text-bright)",
                  }}
                >
                  {tier.name}
                </h3>

                <div className="mt-4 flex items-baseline gap-1">
                  <span
                    className="text-5xl font-bold tracking-tight"
                    style={{
                      fontFamily: "var(--font-jetbrains-mono)",
                      color: "var(--text-bright)",
                      fontSize: "48px",
                    }}
                  >
                    ${tier.price}
                  </span>
                  <span
                    className="text-sm"
                    style={{ color: "var(--text-muted)" }}
                  >
                    /mo
                  </span>
                </div>

                <p
                  className="mt-1 text-sm"
                  style={{
                    fontFamily: "var(--font-jetbrains-mono)",
                    color: "var(--text-secondary)",
                  }}
                >
                  {tier.credits} credits included
                </p>

                <div
                  className="my-6 h-px"
                  style={{
                    background:
                      "linear-gradient(to right, transparent, var(--border-subtle), transparent)",
                  }}
                />

                <ul className="flex flex-1 flex-col gap-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0"
                        style={{ color: "var(--mk-accent)" }}
                      />
                      <span
                        className="text-sm"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="https://app.pulseassist.ai/login"
                  className="mt-8 flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 hover:scale-105"
                  style={
                    tier.popular
                      ? {
                          backgroundColor: "var(--mk-accent)",
                          color: "var(--bg-void)",
                          boxShadow: "0 0 24px var(--mk-accent-glow)",
                        }
                      : {
                          border: "1px solid var(--border-subtle)",
                          color: "var(--text-primary)",
                        }
                  }
                >
                  Get Started
                </Link>
              </GlassCard>
            </motion.div>
          ))}
        </StaggerContainer>

        <div className="mt-8 text-center">
          <Link
            href="/pricing"
            className="text-sm font-medium transition-colors duration-200 hover:opacity-80"
            style={{ color: "var(--mk-accent)" }}
          >
            View full pricing &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
