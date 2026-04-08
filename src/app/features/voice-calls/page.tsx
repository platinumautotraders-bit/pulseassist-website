import type { Metadata } from "next";
import VoiceCallsClient from "./client";

export const metadata: Metadata = {
  title: "Voice Calls",
  description:
    "AI-powered phone calls with accent-matched voice, dynamic mid-call responses, and full transcription. Powered by Telnyx and ElevenLabs.",
  openGraph: {
    title: "Voice Calls — PulseAssist",
    description:
      "Your AI agent makes and receives real phone calls. Accent-matched voice, real-time decision making, full transcripts.",
  },
};

export default function VoiceCallsPage() {
  return <VoiceCallsClient />;
}
