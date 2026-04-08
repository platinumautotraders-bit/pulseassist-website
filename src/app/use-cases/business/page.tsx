import type { Metadata } from "next";
import BusinessClient from "./client";

export const metadata: Metadata = {
  title: "Business Operations",
  description:
    "Your autonomous operations team. PulseAssist manages calls, schedules, research, and repetitive workflows — learning your business deeply.",
  openGraph: {
    title: "Business Operations — PulseAssist",
    description:
      "Stop hiring for tasks an AI can own. Autonomous phone calls, scheduling, research, and 40+ integrations.",
  },
};

export default function BusinessPage() {
  return <BusinessClient />;
}
