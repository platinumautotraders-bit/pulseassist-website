import type { Metadata } from "next";
import CompanionClient from "./client";

export const metadata: Metadata = {
  title: "Personal Companion",
  description:
    "An AI that actually knows you. PulseAssist develops a real personality, remembers everything, and evolves alongside you over weeks and months.",
  openGraph: {
    title: "Personal Companion — PulseAssist",
    description:
      "An AI that actually knows you. Develops real personality, emotional awareness, and a private journal.",
  },
};

export default function CompanionPage() {
  return <CompanionClient />;
}
