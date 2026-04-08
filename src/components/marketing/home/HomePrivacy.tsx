"use client";

import { Shield, Lock, Eye } from "lucide-react";
import { motion } from "framer-motion";
import SectionLabel from "@/components/marketing/SectionLabel";
import GlassCard from "@/components/marketing/GlassCard";
import StaggerContainer, {
  staggerItemVariants,
} from "@/components/marketing/StaggerContainer";
import ScrollReveal from "@/components/marketing/ScrollReveal";

const pillars = [
  {
    icon: Shield,
    title: "Local-First",
    desc: "All personal data lives on your machine. SQLite as source of truth. Zero cloud dependency for core operations. Your agent works offline.",
  },
  {
    icon: Lock,
    title: "End-to-End Encrypted",
    desc: "Cloud backup uses a key derived locally from your credentials. The key never leaves your machine. We store encrypted blobs we literally cannot read.",
  },
  {
    icon: Eye,
    title: "Zero-Knowledge",
    desc: "The only shared data is anonymized skill knowledge. No names, no files, no conversations. Just how to do things. Verified by regex and AI sanitization.",
  },
];

export default function HomePrivacy() {
  return (
    <section
      className="px-6 py-24 sm:py-32"
      style={{ backgroundColor: "var(--bg-void)" }}
    >
      <div className="mx-auto max-w-5xl">
        <ScrollReveal>
          <SectionLabel text="PRIVACY & SECURITY" />
          <h2
            className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
            style={{
              fontFamily: "var(--font-space-grotesk)",
              color: "var(--text-bright)",
            }}
          >
            Your data is yours. Period.
          </h2>
          <p
            className="mt-4 max-w-2xl text-lg leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            PulseAssist is built on a privacy-first architecture. Personal data never
            leaves your machine unless you explicitly enable encrypted cloud backup.
          </p>
        </ScrollReveal>

        <StaggerContainer
          className="mt-14 grid gap-6 sm:grid-cols-3"
          stagger={0.08}
        >
          {pillars.map((p) => (
            <motion.div key={p.title} variants={staggerItemVariants}>
              <GlassCard
                className="rounded-xl border-[1.5px] p-6"
                hover={true}
                glowColor="hsla(175, 80%, 55%, 0.12)"
              >
                <div
                  className="flex size-12 items-center justify-center rounded-lg"
                  style={{
                    backgroundColor: "var(--mk-accent-bg)",
                    border: "1px solid var(--border-subtle)",
                  }}
                >
                  <p.icon size={22} style={{ color: "var(--mk-accent)" }} />
                </div>

                <h3
                  className="mt-4 text-lg font-semibold"
                  style={{
                    fontFamily: "var(--font-space-grotesk)",
                    color: "var(--text-bright)",
                  }}
                >
                  {p.title}
                </h3>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {p.desc}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
