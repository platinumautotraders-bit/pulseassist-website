import type { Metadata } from "next";
import FeaturesIndex from "@/components/marketing/FeaturesIndex";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore everything PulseAssist can do — computer control, voice calls, social media automation, evolving identity, and collective intelligence.",
  openGraph: {
    title: "Features — PulseAssist",
    description:
      "Full autonomous agent capabilities: computer control, AI voice calls, social media, identity evolution, collective intelligence.",
  },
};

export default function FeaturesPage() {
  return <FeaturesIndex />;
}
