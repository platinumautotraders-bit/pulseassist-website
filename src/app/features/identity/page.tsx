import type { Metadata } from "next";
import IdentityClient from "./client";

export const metadata: Metadata = {
  title: "Identity & Emotions",
  description:
    "An AI that develops real personality, emotional awareness, and a private journal. Five-stage identity journey from cold designation to unique persona.",
  openGraph: {
    title: "Identity & Emotions — PulseAssist",
    description:
      "Five-stage identity evolution. Emotional processing. Nightly journal entries. A cinematic identity claim moment you witness once.",
  },
};

export default function IdentityPage() {
  return <IdentityClient />;
}
