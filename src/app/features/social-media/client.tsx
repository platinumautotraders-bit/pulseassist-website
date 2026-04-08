"use client";

import {
  Share2,
  ImagePlus,
  PenTool,
  CalendarCheck,
  BarChart3,
  Eye,
  MessageSquare,
  TrendingUp,
  Palette,
  Clock,
  Layers,
  Sparkles,
} from "lucide-react";
import FeaturePageLayout from "@/components/marketing/FeaturePageLayout";

export default function SocialMediaClient() {
  return (
    <FeaturePageLayout
      icon={Share2}
      title="Social Media"
      subtitle="From ideation to posting to engagement management. Your agent generates original content, schedules across platforms, and tracks performance — all in your brand voice."
      steps={[
        {
          icon: Sparkles,
          title: "Content ideation",
          description:
            "Your agent monitors trends in your niche, analyzes what performs well, and generates content ideas with supporting data. You pick the winners.",
        },
        {
          icon: ImagePlus,
          title: "Asset creation",
          description:
            "AI-generated images matched to your brand style. Written copy in your voice. Platform-specific formatting handled automatically.",
        },
        {
          icon: CalendarCheck,
          title: "Schedule and post",
          description:
            "Visual content calendar across all platforms. Optimal posting times calculated from engagement data. Automatic publishing.",
        },
        {
          icon: BarChart3,
          title: "Analyze and optimize",
          description:
            "Track engagement, reach, and conversions. Your agent learns what works and adjusts the content strategy over time.",
        },
      ]}
      capabilities={[
        {
          icon: Palette,
          title: "Brand-matched images",
          description:
            "Production-quality AI images that match your visual identity. Product shots, illustrations, social graphics — not generic stock art.",
        },
        {
          icon: PenTool,
          title: "Voice-matched copy",
          description:
            "Your agent learns your writing style, humor, and tone. Drafts that sound like you wrote them, not like a template.",
        },
        {
          icon: Layers,
          title: "Multi-platform support",
          description:
            "Instagram, X, LinkedIn, TikTok, YouTube. One calendar, platform-specific formatting, automated cross-posting.",
        },
        {
          icon: TrendingUp,
          title: "Trend detection",
          description:
            "Monitors trending topics and conversations in your industry. Suggests timely content before the window closes.",
        },
        {
          icon: MessageSquare,
          title: "Engagement management",
          description:
            "Monitors comments and DMs across platforms. Drafts responses in your voice for approval. Never misses a conversation.",
        },
        {
          icon: Clock,
          title: "Optimal timing",
          description:
            "Analyzes your audience's active hours and engagement patterns. Posts at the moment most likely to drive reach.",
        },
      ]}
    />
  );
}
