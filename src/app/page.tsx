import type { Metadata } from "next";
import StructuredData from "@/components/marketing/StructuredData";
import HomeHero from "@/components/marketing/home/HomeHero";
import HomeStats from "@/components/marketing/home/HomeStats";
import HomeCapabilities from "@/components/marketing/home/HomeCapabilities";
import HomeIdentity from "@/components/marketing/home/HomeIdentity";
import HomePrivacy from "@/components/marketing/home/HomePrivacy";
import HomePricing from "@/components/marketing/home/HomePricing";
import HomePrinciples from "@/components/marketing/home/HomePrinciples";
import HomeCTA from "@/components/marketing/home/HomeCTA";

export const metadata: Metadata = {
  title: "PulseAssist — Autonomous AI Assistant",
  description:
    "An autonomous AI assistant that develops its own personality, controls your computer, makes phone calls, and evolves to serve you. One install. Full control. Always learning.",
  openGraph: {
    title: "PulseAssist — Autonomous AI Assistant",
    description:
      "An autonomous AI assistant that develops its own personality, controls your computer, makes phone calls, and evolves to serve you.",
    url: "https://pulseassist.ai",
    siteName: "PulseAssist",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PulseAssist — Autonomous AI Assistant",
    description:
      "An autonomous AI that grows, learns, and evolves to serve you.",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "PulseAssist",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Windows, macOS, Linux",
  description:
    "An autonomous AI assistant that develops its own personality, controls your computer, makes phone calls, and evolves to serve you.",
  url: "https://pulseassist.ai",
  offers: [
    {
      "@type": "Offer",
      name: "Starter",
      price: "99",
      priceCurrency: "USD",
      billingIncrement: "P1M",
    },
    {
      "@type": "Offer",
      name: "Pro",
      price: "249",
      priceCurrency: "USD",
      billingIncrement: "P1M",
    },
    {
      "@type": "Offer",
      name: "Business",
      price: "499",
      priceCurrency: "USD",
      billingIncrement: "P1M",
    },
  ],
  featureList: [
    "Computer Control via Anthropic Computer Use",
    "AI Voice Calls with accent matching",
    "Social Media Automation",
    "Evolving Identity and Personality",
    "Self-Evolution with user approval",
    "40+ Integrations",
    "End-to-End Encrypted Cloud Backup",
    "Local-First Privacy Architecture",
  ],
};

export default function HomePage() {
  return (
    <>
      <StructuredData data={structuredData} />
      <main>
        <HomeHero />
        <HomeStats />
        <HomeCapabilities />
        <HomeIdentity />
        <HomePrivacy />
        <HomePricing />
        <HomePrinciples />
        <HomeCTA />
      </main>
    </>
  );
}
