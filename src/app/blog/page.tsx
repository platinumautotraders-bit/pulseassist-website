import type { Metadata } from "next";
import GlassCard from "@/components/marketing/GlassCard";
import SectionLabel from "@/components/marketing/SectionLabel";
import { BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "PulseAssist blog. Articles on AI agents, identity evolution, autonomous computing, and privacy-first architecture.",
};

export default function BlogPage() {
  return (
    <main className="min-h-screen px-6 pt-32 pb-24 sm:pt-40">
      <div className="mx-auto max-w-3xl text-center">
        <SectionLabel text="Blog" className="justify-center" />
        <h1
          className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl"
          style={{
            fontFamily: "var(--font-space-grotesk)",
            color: "var(--text-bright)",
          }}
        >
          Blog
        </h1>

        <div className="mt-16">
          <GlassCard hover={false} className="p-10">
            <div className="flex flex-col items-center">
              <div
                className="flex size-12 items-center justify-center rounded-xl"
                style={{ backgroundColor: "var(--mk-accent-bg)" }}
              >
                <BookOpen
                  size={24}
                  style={{ color: "var(--mk-accent)" }}
                />
              </div>
              <h2
                className="mt-4 text-xl font-semibold"
                style={{
                  fontFamily: "var(--font-space-grotesk)",
                  color: "var(--text-primary)",
                }}
              >
                Coming soon
              </h2>
              <p
                className="mt-2 text-sm"
                style={{ color: "var(--text-secondary)" }}
              >
                We are preparing articles on AI agent architecture, identity
                evolution, privacy-first design, and the future of autonomous
                computing. Check back soon.
              </p>
            </div>
          </GlassCard>
        </div>
      </div>
    </main>
  );
}
