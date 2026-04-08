import type { Metadata } from "next";
import PricingClient from "./client";
import StructuredData from "@/components/marketing/StructuredData";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "PulseAssist pricing plans. Starter at $99/mo, Pro at $249/mo, Business at $499/mo. Credit-based usage with no surprise charges.",
  openGraph: {
    title: "Pricing — PulseAssist",
    description:
      "Simple credit-based pricing. Starter $99/mo, Pro $249/mo, Business $499/mo. 14-day free trial.",
  },
};

const productData = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "PulseAssist",
  description: "Autonomous AI assistant with evolving personality",
  brand: { "@type": "Brand", name: "PulseAssist" },
  offers: [
    {
      "@type": "Offer",
      name: "Starter",
      price: "99",
      priceCurrency: "USD",
      url: "https://pulseassist.ai/pricing",
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      name: "Pro",
      price: "249",
      priceCurrency: "USD",
      url: "https://pulseassist.ai/pricing",
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      name: "Business",
      price: "499",
      priceCurrency: "USD",
      url: "https://pulseassist.ai/pricing",
      availability: "https://schema.org/InStock",
    },
  ],
};

const faqData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is a credit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Credits are the universal unit for all PulseAssist actions. Different tasks cost different amounts — a standard AI task costs 1 credit, a phone call costs 5 credits per minute, image generation costs 4 credits.",
      },
    },
    {
      "@type": "Question",
      name: "What happens when I run out of credits?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can continue using PulseAssist at your tier's overage rate. Starter: $0.40/credit, Pro: $0.30/credit, Business: $0.20/credit. Your agent will notify you when credits are running low.",
      },
    },
    {
      "@type": "Question",
      name: "Can I upgrade or downgrade my plan?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Upgrades take effect immediately with prorated charges. Downgrades take effect at the next billing cycle. Your agent's identity and data are preserved across plan changes.",
      },
    },
    {
      "@type": "Question",
      name: "Is there a free trial?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — 14 days free on any plan. No credit card required to start. Full access to all features in your selected tier.",
      },
    },
    {
      "@type": "Question",
      name: "What happens to my agent if I cancel?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Your agent's identity, journal, and all data remain on your local machine. Cloud backups (Pro/Business) are retained for 30 days after cancellation. You can re-subscribe anytime and pick up where you left off.",
      },
    },
  ],
};

export default function PricingPage() {
  return (
    <>
      <StructuredData data={productData} />
      <StructuredData data={faqData} />
      <PricingClient />
    </>
  );
}
