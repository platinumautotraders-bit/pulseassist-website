"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Monitor,
  Phone,
  Share2,
  Brain,
  Network,
  ArrowRight,
  Heart,
  Briefcase,
  Code2,
  Palette,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";

const featureItems = [
  { icon: Monitor, label: "Computer Control", href: "/features/computer-control" },
  { icon: Phone, label: "Voice Calls", href: "/features/voice-calls" },
  { icon: Share2, label: "Social Media", href: "/features/social-media" },
  { icon: Brain, label: "Identity", href: "/features/identity" },
  { icon: Network, label: "Collective", href: "/features/collective" },
];

const useCaseItems = [
  { icon: Heart, label: "Companion", href: "/use-cases/companion" },
  { icon: Briefcase, label: "Business", href: "/use-cases/business" },
  { icon: Code2, label: "Developer", href: "/use-cases/developer" },
  { icon: Palette, label: "Creator", href: "/use-cases/creator" },
];

interface DropdownProps {
  items: { icon: React.ComponentType<{ size?: number }>; label: string; href: string }[];
  viewAllHref?: string;
  viewAllLabel?: string;
}

function DropdownPanel({ items, viewAllHref, viewAllLabel }: DropdownProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.15 }}
      className="absolute left-1/2 top-full z-50 mt-2 -translate-x-1/2 rounded-xl border border-[var(--border-subtle)] backdrop-blur-[16px] p-2"
      style={{ backgroundColor: "var(--bg-glass)" }}
    >
      <div className="flex flex-col gap-0.5 min-w-[200px]">
        {items.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-[var(--bg-elevated)]"
            style={{ color: "var(--text-secondary)" }}
          >
            <item.icon size={16} />
            <span>{item.label}</span>
          </Link>
        ))}
        {viewAllHref && (
          <>
            <div
              className="my-1 h-px"
              style={{
                background:
                  "linear-gradient(to right, transparent, var(--border-subtle), transparent)",
              }}
            />
            <Link
              href={viewAllHref}
              className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-[var(--bg-elevated)]"
              style={{ color: "var(--mk-accent)" }}
            >
              {viewAllLabel ?? "View All"}
              <ArrowRight size={14} />
            </Link>
          </>
        )}
      </div>
    </motion.div>
  );
}

function NavDropdown({
  label,
  items,
  viewAllHref,
  viewAllLabel,
}: {
  label: string;
} & DropdownProps) {
  const [open, setOpen] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  function enter() {
    clearTimeout(timeoutRef.current);
    setOpen(true);
  }

  function leave() {
    timeoutRef.current = setTimeout(() => setOpen(false), 150);
  }

  return (
    <div className="relative" onMouseEnter={enter} onMouseLeave={leave}>
      <button
        className="flex items-center gap-1 text-sm font-medium transition-colors hover:text-[var(--text-bright)]"
        style={{ color: "var(--text-secondary)" }}
      >
        {label}
        <ChevronDown size={14} className={cn("transition-transform", open && "rotate-180")} />
      </button>
      <AnimatePresence>{open && <DropdownPanel items={items} viewAllHref={viewAllHref} viewAllLabel={viewAllLabel} />}</AnimatePresence>
    </div>
  );
}

export default function MarketingNav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 16);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={cn(
          "fixed top-0 z-[100] flex h-16 w-full items-center justify-between px-6 backdrop-blur-[16px] transition-all duration-300 lg:px-10",
          scrolled
            ? "border-b border-[var(--border-subtle)] bg-[var(--bg-glass)]"
            : "bg-transparent"
        )}
      >
        {/* Logo — brain mark + wordmark */}
        <Link href="/" className="flex items-center gap-2.5">
          <img
            src="/icons/icon-192x192.png"
            alt=""
            aria-hidden="true"
            className="h-7 w-7"
          />
          <span
            className="text-lg font-semibold tracking-tight"
            style={{
              fontFamily: "var(--font-space-grotesk)",
              color: "var(--text-bright)",
            }}
          >
            PulseAssist
          </span>
          <span
            className="block size-1 rounded-full animate-pulse"
            style={{
              backgroundColor: "var(--mk-accent)",
              boxShadow: "0 0 6px var(--mk-accent-glow)",
            }}
          />
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 lg:flex">
          <NavDropdown
            label="Features"
            items={featureItems}
            viewAllHref="/features"
            viewAllLabel="View All"
          />
          <NavDropdown label="Use Cases" items={useCaseItems} />
          <Link
            href="/pricing"
            className="text-sm font-medium transition-colors hover:text-[var(--text-bright)]"
            style={{ color: "var(--text-secondary)" }}
          >
            Pricing
          </Link>
          <Link
            href="/about"
            className="text-sm font-medium transition-colors hover:text-[var(--text-bright)]"
            style={{ color: "var(--text-secondary)" }}
          >
            About
          </Link>
        </div>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href="https://app.pulseassist.ai/login"
            className="text-sm font-medium transition-colors hover:text-[var(--text-bright)]"
            style={{ color: "var(--text-secondary)" }}
          >
            Log In
          </Link>
          <Link
            href="https://app.pulseassist.ai/login"
            className="rounded-full px-5 py-2 text-sm font-semibold transition-all duration-200 hover:scale-105"
            style={{
              backgroundColor: "var(--mk-accent)",
              color: "var(--bg-void)",
              boxShadow: "0 0 16px var(--mk-accent-glow)",
            }}
          >
            Get Started
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden"
          style={{ color: "var(--text-primary)" }}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </motion.nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[99] flex flex-col pt-16 backdrop-blur-[20px] lg:hidden"
            style={{ backgroundColor: "hsla(220, 20%, 4%, 0.95)" }}
          >
            <div className="flex flex-1 flex-col gap-1 overflow-y-auto px-6 py-6">
              {/* Features expandable */}
              <button
                onClick={() =>
                  setMobileExpanded(mobileExpanded === "features" ? null : "features")
                }
                className="flex items-center justify-between rounded-lg px-3 py-3 text-base font-medium"
                style={{ color: "var(--text-primary)" }}
              >
                Features
                <ChevronDown
                  size={16}
                  className={cn(
                    "transition-transform",
                    mobileExpanded === "features" && "rotate-180"
                  )}
                />
              </button>
              <AnimatePresence>
                {mobileExpanded === "features" && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-col gap-0.5 pb-2 pl-3">
                      {featureItems.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          <item.icon size={16} />
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Use Cases expandable */}
              <button
                onClick={() =>
                  setMobileExpanded(mobileExpanded === "usecases" ? null : "usecases")
                }
                className="flex items-center justify-between rounded-lg px-3 py-3 text-base font-medium"
                style={{ color: "var(--text-primary)" }}
              >
                Use Cases
                <ChevronDown
                  size={16}
                  className={cn(
                    "transition-transform",
                    mobileExpanded === "usecases" && "rotate-180"
                  )}
                />
              </button>
              <AnimatePresence>
                {mobileExpanded === "usecases" && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-col gap-0.5 pb-2 pl-3">
                      {useCaseItems.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          <item.icon size={16} />
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <Link
                href="/pricing"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium"
                style={{ color: "var(--text-primary)" }}
              >
                Pricing
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium"
                style={{ color: "var(--text-primary)" }}
              >
                About
              </Link>

              <div className="mt-auto flex flex-col gap-3 pt-6">
                <Link
                  href="https://app.pulseassist.ai/login"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-3 text-center text-base font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Log In
                </Link>
                <Link
                  href="https://app.pulseassist.ai/login"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full py-3 text-center text-base font-semibold"
                  style={{
                    backgroundColor: "var(--mk-accent)",
                    color: "var(--bg-void)",
                  }}
                >
                  Get Started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
