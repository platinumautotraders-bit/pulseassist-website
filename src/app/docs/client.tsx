"use client";

import {
  BookOpen,
  Download,
  Terminal,
  Key,
  Play,
  Monitor,
  Server,
  Globe,
  Database,
  Cpu,
  ArrowRight,
} from "lucide-react";
import ScrollReveal from "@/components/marketing/ScrollReveal";
import SectionLabel from "@/components/marketing/SectionLabel";
import GlassCard from "@/components/marketing/GlassCard";
import GradientDivider from "@/components/marketing/GradientDivider";
import CTABanner from "@/components/marketing/CTABanner";

export default function DocsClient() {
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
              <BookOpen size={28} style={{ color: "var(--mk-accent)" }} />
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
              Get Started
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p
              className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              One download, one command. PulseAssist installs everything it needs
              and starts running on your machine.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <GradientDivider />

      {/* Prerequisites */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <ScrollReveal>
            <SectionLabel text="Prerequisites" />
            <h2
              className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                color: "var(--text-bright)",
              }}
            >
              What you need
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <GlassCard hover={false} className="mt-8 p-6">
              <ul className="space-y-4">
                {[
                  {
                    label: "Python 3.12+",
                    note: "Backend runtime",
                  },
                  {
                    label: "Node.js 20+",
                    note: "Frontend runtime",
                  },
                  {
                    label: "Redis",
                    note: "Task queue and caching (installer can set this up)",
                  },
                  {
                    label: "Anthropic API key",
                    note: "Required for the AI brain",
                  },
                  {
                    label: "A dedicated machine (recommended)",
                    note: "PulseAssist controls screen/mouse/keyboard",
                  },
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3"
                  >
                    <ArrowRight
                      size={16}
                      className="mt-0.5 shrink-0"
                      style={{ color: "var(--mk-accent)" }}
                    />
                    <div>
                      <span
                        className="text-sm font-medium"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {item.label}
                      </span>
                      <span
                        className="ml-2 text-sm"
                        style={{ color: "var(--text-muted)" }}
                      >
                        — {item.note}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </ScrollReveal>
        </div>
      </section>

      <GradientDivider />

      {/* Installation Steps */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <ScrollReveal>
            <SectionLabel text="Installation" />
            <h2
              className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                color: "var(--text-bright)",
              }}
            >
              Four steps to a running agent
            </h2>
          </ScrollReveal>

          <div className="mt-12 space-y-0">
            {[
              {
                icon: Download,
                title: "Download and extract",
                description:
                  "Download the PulseAssist package and extract it to your preferred location.",
                code: "# Download the latest release\ncurl -L https://github.com/pulseassist/pulseassist/releases/latest/download/pulseassist.tar.gz -o pulseassist.tar.gz\ntar -xzf pulseassist.tar.gz\ncd pulseassist",
              },
              {
                icon: Terminal,
                title: "Run the installer",
                description:
                  "The setup script checks dependencies, installs packages, and walks you through configuration.",
                code: "# Unix/macOS\npython setup.py\n\n# Windows PowerShell\npython setup.py\n# Or: .\\install.ps1",
              },
              {
                icon: Key,
                title: "Configure API keys",
                description:
                  "The installer prompts for your keys. Only the Anthropic API key is required — everything else is optional.",
                code: '# The installer writes .env.local for you\n# You can also edit manually:\n\nANTHROPIC_API_KEY=sk-ant-...\nTELEGRAM_BOT_TOKEN=...        # optional\nTELNYX_API_KEY=...             # optional\nELEVENLABS_API_KEY=...         # optional',
              },
              {
                icon: Play,
                title: "Start PulseAssist",
                description:
                  "The installer starts all services automatically. Open your browser and your agent is ready.",
                code: "# Services start automatically after setup:\n# - FastAPI backend (port 8000)\n# - Next.js frontend (port 3001)\n# - Redis (port 6379)\n# - Caddy reverse proxy (port 3000)\n\n# Open in browser:\n# http://localhost:3000\n\n# Or manage manually:\npm2 start ecosystem.config.js\npm2 status",
              },
            ].map((step, i) => {
              const StepIcon = step.icon;
              return (
                <ScrollReveal key={i} delay={i * 0.1}>
                  <div className="relative flex gap-6 pb-12 last:pb-0">
                    {i < 3 && (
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
                      <StepIcon
                        size={20}
                        style={{ color: "var(--mk-accent)" }}
                      />
                    </div>

                    <div className="flex-1 pt-1">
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

                      <div
                        className="mt-4 overflow-x-auto rounded-lg border p-4"
                        style={{
                          backgroundColor: "var(--bg-void)",
                          borderColor: "var(--border-subtle)",
                        }}
                      >
                        <pre
                          className="text-[13px] leading-relaxed"
                          style={{
                            fontFamily: "var(--font-jetbrains-mono)",
                            color: "var(--text-secondary)",
                          }}
                        >
                          <code>{step.code}</code>
                        </pre>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <GradientDivider />

      {/* API Keys */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <ScrollReveal>
            <SectionLabel text="API keys" />
            <h2
              className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                color: "var(--text-bright)",
              }}
            >
              Service configuration
            </h2>
            <p
              className="mt-4 text-base leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              Only the Anthropic API key is required. All other services are
              optional and can be added later.
            </p>
          </ScrollReveal>

          <div className="mt-8 space-y-4">
            {[
              {
                name: "Anthropic",
                required: true,
                purpose: "AI brain (Computer Use, reasoning, chat)",
                link: "https://console.anthropic.com",
              },
              {
                name: "Telegram",
                required: false,
                purpose: "Bot communication channel",
                link: "https://t.me/BotFather",
              },
              {
                name: "Telnyx",
                required: false,
                purpose: "Phone calls (SIP telephony)",
                link: "https://portal.telnyx.com",
              },
              {
                name: "ElevenLabs",
                required: false,
                purpose: "Voice synthesis (TTS)",
                link: "https://elevenlabs.io",
              },
              {
                name: "Supabase",
                required: false,
                purpose: "Cloud backup + dashboard auth",
                link: "https://supabase.com",
              },
            ].map((key, i) => (
              <ScrollReveal key={i} delay={i * 0.05}>
                <GlassCard hover={false} className="flex items-center justify-between px-5 py-4">
                  <div className="flex items-center gap-3">
                    <span
                      className="text-sm font-medium"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {key.name}
                    </span>
                    <span
                      className="rounded-full px-2 py-0.5 text-xs"
                      style={{
                        backgroundColor: key.required
                          ? "var(--mk-accent-bg)"
                          : "var(--bg-elevated)",
                        color: key.required
                          ? "var(--mk-accent)"
                          : "var(--text-muted)",
                      }}
                    >
                      {key.required ? "Required" : "Optional"}
                    </span>
                    <span
                      className="hidden text-sm sm:inline"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {key.purpose}
                    </span>
                  </div>
                  <a
                    href={key.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium transition-colors hover:underline"
                    style={{ color: "var(--mk-accent)" }}
                  >
                    Get key
                  </a>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <GradientDivider />

      {/* Architecture Overview */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <ScrollReveal>
            <SectionLabel text="Architecture" />
            <h2
              className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                color: "var(--text-bright)",
              }}
            >
              How it all fits together
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <GlassCard hover={false} className="mt-8 p-6">
              <div className="space-y-6">
                {[
                  {
                    icon: Cpu,
                    label: "Python Backend",
                    detail:
                      "FastAPI + Uvicorn. Computer Use, task execution, phone calls, identity system, learning engine, Celery workers.",
                  },
                  {
                    icon: Monitor,
                    label: "Next.js Frontend",
                    detail:
                      "App Router + TypeScript. Dashboard, chat, journal reader, identity display, live screen viewer, settings.",
                  },
                  {
                    icon: Database,
                    label: "SQLite (Local)",
                    detail:
                      "All data stored locally. Auto-creates on first run. Sensitive fields encrypted at rest.",
                  },
                  {
                    icon: Server,
                    label: "Redis",
                    detail:
                      "Task queue (Celery) and caching layer. Runs locally alongside the main services.",
                  },
                  {
                    icon: Globe,
                    label: "Caddy Reverse Proxy",
                    detail:
                      "Single port entry. Routes /api/v1/* to backend, everything else to frontend. Handles HTTPS automatically.",
                  },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="flex items-start gap-4">
                      <div
                        className="flex size-9 shrink-0 items-center justify-center rounded-lg"
                        style={{ backgroundColor: "var(--mk-accent-bg)" }}
                      >
                        <Icon
                          size={18}
                          style={{ color: "var(--mk-accent)" }}
                        />
                      </div>
                      <div>
                        <h4
                          className="text-sm font-semibold"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {item.label}
                        </h4>
                        <p
                          className="mt-0.5 text-sm leading-relaxed"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          </ScrollReveal>
        </div>
      </section>

      <CTABanner
        headline="Ready to install?"
        subtitle="One command. Five minutes. Your agent is live."
      />
    </main>
  );
}
