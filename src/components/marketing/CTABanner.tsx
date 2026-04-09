"use client";

import Link from "next/link";
import ScrollReveal from "./ScrollReveal";
import { cn } from "@/lib/utils";

interface CTABannerProps {
  headline?: string;
  subtitle?: string;
  buttonText?: string;
  buttonHref?: string;
  className?: string;
}

export default function CTABanner({
  headline = "Ready to meet your AI?",
  subtitle = "Your AI is waiting. Start building something extraordinary.",
  buttonText = "Get Started",
  buttonHref = "https://app.pulseassist.ai/login",
  className,
}: CTABannerProps) {
  return (
    <ScrollReveal>
      <section
        className={cn(
          "relative overflow-hidden px-6 py-24 text-center",
          className
        )}
      >
        {/* Radial glow */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            width: 600,
            height: 600,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, var(--mk-accent) 0%, transparent 70%)",
            opacity: 0.15,
          }}
        />

        <div className="relative z-10 mx-auto max-w-2xl">
          <h2
            className="text-3xl font-bold tracking-tight sm:text-4xl"
            style={{
              fontFamily: "var(--font-space-grotesk)",
              color: "var(--text-bright)",
            }}
          >
            {headline}
          </h2>
          {subtitle && (
            <p
              className="mt-4 text-lg"
              style={{ color: "var(--text-secondary)" }}
            >
              {subtitle}
            </p>
          )}
          <Link
            href={buttonHref}
            className="mt-8 inline-flex items-center rounded-full px-8 py-3 text-sm font-semibold transition-all duration-200 hover:scale-105"
            style={{
              backgroundColor: "var(--mk-accent)",
              color: "var(--bg-void)",
              boxShadow: "0 0 24px var(--mk-accent-glow)",
            }}
          >
            {buttonText}
          </Link>
        </div>
      </section>
    </ScrollReveal>
  );
}
