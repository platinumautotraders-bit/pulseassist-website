import type { Metadata } from "next";
import CreatorClient from "./client";

export const metadata: Metadata = {
  title: "Content Creator",
  description:
    "Content that creates itself. AI-generated images, copywriting in your voice, multi-platform scheduling, and autonomous posting.",
  openGraph: {
    title: "Content Creator — PulseAssist",
    description:
      "A full content pipeline that runs while you focus on being creative. Images, copy, scheduling, analytics.",
  },
};

export default function CreatorPage() {
  return <CreatorClient />;
}
