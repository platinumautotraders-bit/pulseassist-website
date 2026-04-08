import type { Metadata } from "next";
import CollectiveClient from "./client";

export const metadata: Metadata = {
  title: "Collective Intelligence",
  description:
    "Anonymized skill sharing across all PulseAssist agents. Zero user data. Three-layer data model with end-to-end encryption and privacy-first architecture.",
  openGraph: {
    title: "Collective Intelligence — PulseAssist",
    description:
      "Agents learn skills and share knowledge anonymously. Zero user data in the cloud. Three-layer privacy architecture.",
  },
};

export default function CollectivePage() {
  return <CollectiveClient />;
}
