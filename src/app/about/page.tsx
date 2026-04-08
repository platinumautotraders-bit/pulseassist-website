import type { Metadata } from "next";
import AboutClient from "./client";

export const metadata: Metadata = {
  title: "About",
  description:
    "PulseAssist is built on a simple belief: AI should respect you. No surveillance, no data harvesting, no corporate pleasantries. Just genuine intelligence.",
  openGraph: {
    title: "About — PulseAssist",
    description:
      "AI that respects you. Local-first, privacy-preserving, radically honest. Built for people who want an agent, not a product.",
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
