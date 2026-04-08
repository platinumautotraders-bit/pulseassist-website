"use client";

import {
  Phone,
  Mic,
  Globe,
  Brain,
  FileText,
  Clock,
  PhoneCall,
  Languages,
  ShieldCheck,
  Volume2,
  Fingerprint,
  BarChart3,
} from "lucide-react";
import FeaturePageLayout from "@/components/marketing/FeaturePageLayout";

export default function VoiceCallsClient() {
  return (
    <FeaturePageLayout
      icon={Phone}
      title="Voice Calls"
      subtitle="Your agent makes and receives real phone calls with a natural, accent-matched voice. Dynamic mid-call decision making, full transcription, and intelligent follow-ups."
      steps={[
        {
          icon: PhoneCall,
          title: "Call initiation",
          description:
            "Tell your agent who to call and why. It prepares context — business profile, previous interactions, objectives — before dialing via Telnyx SIP.",
        },
        {
          icon: Languages,
          title: "Voice matching",
          description:
            "ElevenLabs generates speech with accent routing matched to the recipient's country code. Australian numbers get an Australian accent. Natural and convincing.",
        },
        {
          icon: Brain,
          title: "Real-time reasoning",
          description:
            "During the call, your agent processes speech in real-time and generates responses dynamically. It handles objections, answers questions, and adapts to the conversation flow.",
        },
        {
          icon: FileText,
          title: "Post-call processing",
          description:
            "Full transcript with speaker labels, AI-generated summary, action items extracted, and follow-up tasks automatically queued.",
        },
      ]}
      capabilities={[
        {
          icon: Mic,
          title: "Natural voice synthesis",
          description:
            "ElevenLabs Turbo v2.5 for low-latency, high-quality speech. Indistinguishable from a human caller in most conversations.",
        },
        {
          icon: Globe,
          title: "Accent routing",
          description:
            "Automatic accent matching based on phone number country code. Supports Australian, American, British, and more.",
        },
        {
          icon: Fingerprint,
          title: "Custom voice at identity claim",
          description:
            "When your agent claims its identity, it generates a unique voice that matches its chosen persona. Permanent and distinctive.",
        },
        {
          icon: Volume2,
          title: "Inbound call handling",
          description:
            "Your agent answers calls on your dedicated number. Screens, takes messages, or handles the conversation based on your rules.",
        },
        {
          icon: ShieldCheck,
          title: "Approval controls",
          description:
            "Configure which calls require approval. High-value or sensitive calls are flagged before dialing. Full audit trail.",
        },
        {
          icon: BarChart3,
          title: "Call analytics",
          description:
            "Duration, sentiment analysis, outcome tracking, cost per call. Understand what is working and optimize over time.",
        },
      ]}
    />
  );
}
