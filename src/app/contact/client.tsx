"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MessageSquare, Clock, CheckCircle2 } from "lucide-react";
import ScrollReveal from "@/components/marketing/ScrollReveal";
import SectionLabel from "@/components/marketing/SectionLabel";
import GlassCard from "@/components/marketing/GlassCard";
import GradientDivider from "@/components/marketing/GradientDivider";
import CTABanner from "@/components/marketing/CTABanner";

export default function ContactClient() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    // Simulated submission
    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
    }, 1200);
  }

  const inputStyle = {
    backgroundColor: "var(--bg-surface)",
    borderColor: "var(--border-subtle)",
    color: "var(--text-primary)",
  };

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
            <SectionLabel text="Contact" className="justify-center" />
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h1
              className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                color: "var(--text-bright)",
              }}
            >
              Get in touch
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p
              className="mx-auto mt-4 max-w-xl text-lg"
              style={{ color: "var(--text-secondary)" }}
            >
              Questions, feedback, partnership inquiries — we read everything.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <GradientDivider />

      {/* Form + Sidebar */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_320px]">
          {/* Form */}
          <ScrollReveal>
            <GlassCard hover={false} className="p-6 sm:p-8">
              {submitted ? (
                <motion.div
                  className="flex flex-col items-center justify-center py-12 text-center"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  <CheckCircle2
                    size={48}
                    style={{ color: "var(--mk-accent)" }}
                  />
                  <h3
                    className="mt-4 text-xl font-semibold"
                    style={{
                      fontFamily: "var(--font-space-grotesk)",
                      color: "var(--text-bright)",
                    }}
                  >
                    Message sent
                  </h3>
                  <p
                    className="mt-2 text-sm"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    We will get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        className="mb-1.5 block text-sm font-medium"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full rounded-lg border px-4 py-2.5 text-sm outline-none transition-colors focus:border-[var(--mk-accent)]"
                        style={inputStyle}
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label
                        className="mb-1.5 block text-sm font-medium"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        className="w-full rounded-lg border px-4 py-2.5 text-sm outline-none transition-colors focus:border-[var(--mk-accent)]"
                        style={inputStyle}
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      className="mb-1.5 block text-sm font-medium"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      Subject
                    </label>
                    <select
                      required
                      className="w-full rounded-lg border px-4 py-2.5 text-sm outline-none transition-colors focus:border-[var(--mk-accent)]"
                      style={inputStyle}
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select a topic
                      </option>
                      <option value="support">Technical support</option>
                      <option value="sales">Sales inquiry</option>
                      <option value="partnership">Partnership</option>
                      <option value="press">Press</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      className="mb-1.5 block text-sm font-medium"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      Message
                    </label>
                    <textarea
                      required
                      rows={6}
                      className="w-full resize-none rounded-lg border px-4 py-2.5 text-sm outline-none transition-colors focus:border-[var(--mk-accent)]"
                      style={inputStyle}
                      placeholder="How can we help?"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-200 hover:scale-105 disabled:opacity-50"
                    style={{
                      backgroundColor: "var(--mk-accent)",
                      color: "var(--bg-void)",
                      boxShadow: "0 0 24px var(--mk-accent-glow)",
                    }}
                  >
                    <Send size={16} />
                    {sending ? "Sending..." : "Send message"}
                  </button>
                </form>
              )}
            </GlassCard>
          </ScrollReveal>

          {/* Sidebar */}
          <ScrollReveal delay={0.1}>
            <div className="space-y-4">
              <GlassCard hover={false} className="p-5">
                <div className="flex items-center gap-3">
                  <Mail size={18} style={{ color: "var(--mk-accent)" }} />
                  <div>
                    <div
                      className="text-sm font-medium"
                      style={{ color: "var(--text-primary)" }}
                    >
                      Email
                    </div>
                    <a
                      href="mailto:hello@pulseassist.ai"
                      className="text-sm transition-colors hover:underline"
                      style={{ color: "var(--mk-accent)" }}
                    >
                      hello@pulseassist.ai
                    </a>
                  </div>
                </div>
              </GlassCard>

              <GlassCard hover={false} className="p-5">
                <div className="flex items-center gap-3">
                  <MessageSquare
                    size={18}
                    style={{ color: "var(--mk-accent)" }}
                  />
                  <div>
                    <div
                      className="text-sm font-medium"
                      style={{ color: "var(--text-primary)" }}
                    >
                      Discord
                    </div>
                    <a
                      href="https://discord.gg/pulseassist"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm transition-colors hover:underline"
                      style={{ color: "var(--mk-accent)" }}
                    >
                      Join our community
                    </a>
                  </div>
                </div>
              </GlassCard>

              <GlassCard hover={false} className="p-5">
                <div className="flex items-center gap-3">
                  <Clock size={18} style={{ color: "var(--mk-accent)" }} />
                  <div>
                    <div
                      className="text-sm font-medium"
                      style={{ color: "var(--text-primary)" }}
                    >
                      Response times
                    </div>
                    <p
                      className="mt-0.5 text-sm"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Support: within 24 hours
                    </p>
                    <p
                      className="text-sm"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Sales: within 4 hours
                    </p>
                    <p
                      className="text-sm"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Critical issues: within 2 hours
                    </p>
                  </div>
                </div>
              </GlassCard>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CTABanner
        headline="Rather just try it?"
        subtitle="Your AI is waiting. Start building something extraordinary."
      />
    </main>
  );
}
