import type { Metadata } from "next";
import SecurityClient from "./client";

export const metadata: Metadata = {
  title: "Security",
  description:
    "PulseAssist security architecture. Local-first data, end-to-end encrypted cloud backup, zero user data in the collective, and comprehensive audit logging.",
  openGraph: {
    title: "Security — PulseAssist",
    description:
      "Your data stays on your machine. Cloud backup is E2E encrypted. Zero user data in our systems. Full audit trail.",
  },
};

export default function SecurityPage() {
  return <SecurityClient />;
}
