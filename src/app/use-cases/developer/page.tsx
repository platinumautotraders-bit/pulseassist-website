import type { Metadata } from "next";
import DeveloperClient from "./client";

export const metadata: Metadata = {
  title: "Developer Tool",
  description:
    "An AI that writes its own upgrades. PulseAssist identifies limitations, proposes code changes, and evolves its capabilities with your approval.",
  openGraph: {
    title: "Developer Tool — PulseAssist",
    description:
      "Self-evolving AI agent. Writes its own upgrades, masters new tools, and ships code autonomously.",
  },
};

export default function DeveloperPage() {
  return <DeveloperClient />;
}
