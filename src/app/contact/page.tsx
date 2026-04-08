import type { Metadata } from "next";
import ContactClient from "./client";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the PulseAssist team. Support, partnerships, press inquiries, and general questions.",
  openGraph: {
    title: "Contact — PulseAssist",
    description: "Reach the PulseAssist team. We typically respond within 24 hours.",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
