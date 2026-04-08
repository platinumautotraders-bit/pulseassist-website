import type { Metadata } from "next";
import DocsClient from "./client";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "Get started with PulseAssist. Installation guide, API key setup, architecture overview, and configuration reference.",
  openGraph: {
    title: "Documentation — PulseAssist",
    description:
      "One-command installation. Full setup guide for Python backend, Next.js frontend, Redis, and Caddy reverse proxy.",
  },
};

export default function DocsPage() {
  return <DocsClient />;
}
