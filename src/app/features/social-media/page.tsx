import type { Metadata } from "next";
import SocialMediaClient from "./client";

export const metadata: Metadata = {
  title: "Social Media",
  description:
    "AI-generated content, multi-platform scheduling, and autonomous posting. A full content pipeline that runs while you focus on what matters.",
  openGraph: {
    title: "Social Media Automation — PulseAssist",
    description:
      "Full content pipeline: AI images, copywriting in your voice, scheduling, posting, and engagement tracking across all platforms.",
  },
};

export default function SocialMediaPage() {
  return <SocialMediaClient />;
}
