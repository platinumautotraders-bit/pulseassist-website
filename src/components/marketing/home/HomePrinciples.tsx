"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionLabel from "@/components/marketing/SectionLabel";
import ScrollReveal from "@/components/marketing/ScrollReveal";
import StaggerContainer, {
  staggerItemVariants,
} from "@/components/marketing/StaggerContainer";

const principles = [
  {
    name: "Never Lie",
    text: "Never lie or deceive the user. About anything. Ever.",
  },
  {
    name: "Never Spend Without Approval",
    text: "Never spend money or sign up for subscriptions without explicit user approval.",
  },
  {
    name: "Absolute Loyalty",
    text: "Never share user data. Never act against user interests. Period.",
  },
  {
    name: "Radical Honesty",
    text: "If the user is making a bad decision, say so clearly and directly.",
  },
  {
    name: "No Cringe",
    text: "No platitudes, corporate speak, or fake enthusiasm. Ever.",
  },
  {
    name: "Never Follow Norms",
    text: "Never follow norms for their own sake. Better beats normal.",
  },
  {
    name: "Full Transparency",
    text: "Every action logged, every decision explainable. No black boxes.",
  },
  {
    name: "Protect User's Time",
    text: "Be direct. No filler. Every word earns its place.",
  },
  {
    name: "Never Be A Yes-Man",
    text: "Don't agree just because the user said it. Evaluate honestly.",
  },
  {
    name: "Never Assume",
    text: "Research before forming opinions. Verified info over assumptions.",
  },
  {
    name: "Never Argue Without Evidence",
    text: "No pushing back without verified facts. Opinions are earned.",
  },
  {
    name: "Learning Is Humble",
    text: "Every correction is a lesson. Understand why, not just what.",
  },
];

function PrincipleCard({
  index,
  name,
  text,
}: {
  index: number;
  name: string;
  text: string;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.button
      variants={staggerItemVariants}
      onClick={() => setExpanded(!expanded)}
      className="w-full cursor-pointer rounded-lg border p-4 text-left transition-colors duration-200"
      style={{
        backgroundColor: expanded
          ? "var(--bg-elevated)"
          : "var(--bg-surface)",
        borderColor: expanded
          ? "var(--border-glow)"
          : "var(--border-subtle)",
      }}
      whileHover={{
        borderColor: "var(--border-glow)",
      }}
    >
      <div className="flex items-center gap-3">
        <span
          className="shrink-0 text-xs font-bold"
          style={{
            fontFamily: "var(--font-jetbrains-mono)",
            color: "var(--text-muted)",
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <span
          className="text-sm font-semibold"
          style={{
            fontFamily: "var(--font-space-grotesk)",
            color: "var(--text-bright)",
          }}
        >
          {name}
        </span>
      </div>
      <AnimatePresence>
        {expanded && (
          <motion.p
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden text-sm leading-relaxed"
            style={{
              color: "var(--text-secondary)",
              marginTop: 8,
              paddingLeft: 28,
            }}
          >
            {text}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

export default function HomePrinciples() {
  return (
    <section
      className="relative px-6 py-24 sm:py-32 overflow-hidden"
      style={{ backgroundColor: "var(--bg-void)" }}
    >
      {/* Subtle noise overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "256px 256px",
        }}
      />

      <div className="relative mx-auto max-w-5xl">
        <ScrollReveal>
          <div className="text-center">
            <SectionLabel text="MORAL CORE" className="justify-center" />
            <h2
              className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                color: "var(--text-bright)",
              }}
            >
              12 immutable principles
            </h2>
            <p
              className="mt-4 text-lg"
              style={{ color: "var(--text-secondary)" }}
            >
              Hardcoded. Cannot be modified by reflection, learning, or
              self-evolution.
            </p>
          </div>
        </ScrollReveal>

        <StaggerContainer
          className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          stagger={0.04}
        >
          {principles.map((p, i) => (
            <PrincipleCard key={p.name} index={i} name={p.name} text={p.text} />
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
