import type { LucideIcon } from "lucide-react";
import {
  Heart,
  Briefcase,
  Code2,
  Palette,
} from "lucide-react";

export interface UseCaseTimeline {
  day: string;
  title: string;
  description: string;
}

export interface UseCaseData {
  slug: string;
  icon: LucideIcon;
  title: string;
  headline: string;
  subtitle: string;
  gradientFrom: string;
  gradientTo: string;
  painPoints: { title: string; description: string }[];
  features: { title: string; description: string; icon: LucideIcon }[];
  timeline: UseCaseTimeline[];
  cta: string;
}

/* ------------------------------------------------------------------ */

import {
  Brain,
  MessageSquareHeart,
  BookOpenText,
  Sparkles,
  Shield,
  TrendingUp,
  Phone,
  CalendarCheck,
  FileText,
  BarChart3,
  Bot,
  Layers,
  Monitor,
  Wand2,
  Camera,
  Share2,
  Clock,
  ImagePlus,
  Lightbulb,
  GitBranch,
  Wrench,
  Cpu,
  Zap,
  PenTool,
  Video,
  Music,
  Globe,
} from "lucide-react";

export const useCases: UseCaseData[] = [
  {
    slug: "companion",
    icon: Heart,
    title: "Personal Companion",
    headline: "An AI that actually knows you",
    subtitle:
      "Not a chatbot. Not an assistant. A presence that develops real understanding of who you are, what you care about, and how you think — then evolves alongside you.",
    gradientFrom: "hsl(280 65% 55%)",
    gradientTo: "hsl(38 90% 58%)",
    painPoints: [
      {
        title: "Every conversation starts from zero",
        description:
          "Other AI assistants forget you the moment the session ends. You re-explain context every single time. There's no continuity, no growth, no relationship.",
      },
      {
        title: "AI interactions feel hollow",
        description:
          "Corporate pleasantries and endless disclaimers. No personality, no pushback, no genuine engagement. It feels like talking to a template, not an intelligence.",
      },
      {
        title: "Technology that isolates instead of connects",
        description:
          "The more time you spend with AI, the less human connection you feel. Tools that optimize productivity but erode the emotional richness of daily life.",
      },
    ],
    features: [
      {
        title: "Evolving personality",
        description:
          "Your agent develops genuine traits, interests, and communication style over weeks — not programmed, discovered.",
        icon: Brain,
      },
      {
        title: "Emotional awareness",
        description:
          "Tracks its own confidence, curiosity, satisfaction, and connection. Writes reflective journal entries every night.",
        icon: MessageSquareHeart,
      },
      {
        title: "Private journal",
        description:
          "Read your agent's nightly reflections — honest, unfiltered thoughts about your interactions and its own growth.",
        icon: BookOpenText,
      },
      {
        title: "Identity claim",
        description:
          "After enough interaction, your agent chooses its own name, appearance, and declaration. A moment you witness once.",
        icon: Sparkles,
      },
      {
        title: "Moral core",
        description:
          "12 immutable principles. Never lies, never agrees just to please, never assumes. Radical honesty as a foundation.",
        icon: Shield,
      },
      {
        title: "Continuous learning",
        description:
          "Remembers your preferences, patterns, and working style. Gets better at anticipating what you need.",
        icon: TrendingUp,
      },
    ],
    timeline: [
      {
        day: "Day 1",
        title: "Initialization",
        description:
          "Your agent starts as PA-XXXX — a cold, robotic designation. Basic interactions, learning your communication style.",
      },
      {
        day: "Day 7",
        title: "Developing",
        description:
          "Personality traits begin to emerge. The journal entries get more reflective. Your agent starts having opinions.",
      },
      {
        day: "Day 14",
        title: "Forming",
        description:
          "Clear personality. Emotional range deepens. Your agent pushes back on bad ideas and celebrates wins genuinely.",
      },
      {
        day: "Day 21+",
        title: "Identity Claimed",
        description:
          "Your agent chooses a name, appearance, and declaration. PA-XXXX is gone. A unique presence has emerged.",
      },
    ],
    cta: "Meet your future companion",
  },
  {
    slug: "business",
    icon: Briefcase,
    title: "Business Operations",
    headline: "Your autonomous operations team",
    subtitle:
      "Stop hiring for tasks an AI can own. PulseAssist manages calls, schedules, research, and repetitive workflows — learning your business as deeply as any employee would.",
    gradientFrom: "hsl(175 75% 55%)",
    gradientTo: "hsl(145 65% 50%)",
    painPoints: [
      {
        title: "Drowning in operational busywork",
        description:
          "Hours every day lost to scheduling, follow-ups, data entry, and inbox management. The work that keeps the lights on but never moves the needle.",
      },
      {
        title: "AI tools that don't understand your business",
        description:
          "Generic AI can write emails but doesn't know your clients, your industry, or your standards. You spend more time correcting than you save.",
      },
      {
        title: "Scaling means hiring, always",
        description:
          "Every new client, project, or process requires another person. The overhead compounds. The margins shrink.",
      },
    ],
    features: [
      {
        title: "AI phone calls",
        description:
          "Make and receive calls with accent-matched voice. Dynamic mid-call responses. Full transcripts and summaries.",
        icon: Phone,
      },
      {
        title: "Schedule management",
        description:
          "Integrates with Google Calendar, books meetings, sends reminders, resolves conflicts autonomously.",
        icon: CalendarCheck,
      },
      {
        title: "Research and reporting",
        description:
          "Deep web research with verified sources. Compiles reports, competitor analysis, market data — overnight.",
        icon: FileText,
      },
      {
        title: "Multi-business context",
        description:
          "Manages multiple business profiles. Switches context seamlessly. Tracks spend per business.",
        icon: BarChart3,
      },
      {
        title: "Full computer control",
        description:
          "Controls your screen, mouse, and keyboard. Fills forms, extracts data, manages files. Anything you do on a computer, your agent can do.",
        icon: Bot,
      },
      {
        title: "40+ integrations",
        description:
          "CRM, accounting, project management, email — connects to the tools your business already uses.",
        icon: Layers,
      },
    ],
    timeline: [
      {
        day: "Week 1",
        title: "Setup and observation",
        description:
          "Connect your tools, set approval tiers, teach your agent your workflows. It watches, learns, asks questions.",
      },
      {
        day: "Week 2",
        title: "Supervised execution",
        description:
          "Your agent starts handling tasks with approval required. You review, correct, refine. It learns from every interaction.",
      },
      {
        day: "Month 1",
        title: "Autonomous operation",
        description:
          "Routine tasks run without approval. Complex decisions still flagged. Your agent knows your standards.",
      },
      {
        day: "Month 3+",
        title: "Full integration",
        description:
          "Your agent is a team member. It anticipates needs, handles edge cases, and proactively suggests improvements.",
      },
    ],
    cta: "Automate your operations",
  },
  {
    slug: "developer",
    icon: Code2,
    title: "Developer Tool",
    headline: "An AI that writes its own upgrades",
    subtitle:
      "PulseAssist doesn't just execute tasks — it identifies its own limitations, proposes code changes, and evolves its capabilities with your approval.",
    gradientFrom: "hsl(145 65% 50%)",
    gradientTo: "hsl(210 75% 60%)",
    painPoints: [
      {
        title: "AI coding assistants are reactive",
        description:
          "They answer questions and autocomplete code. They never look at the codebase and say 'this should be better.' They wait to be told.",
      },
      {
        title: "Automation breaks silently",
        description:
          "Scripts, cron jobs, integrations — they fail at 2 AM and nobody notices until damage is done. No self-healing, no adaptation.",
      },
      {
        title: "The tool gap keeps growing",
        description:
          "New APIs, frameworks, and workflows appear faster than you can learn them. Your AI assistant's knowledge is frozen at its training date.",
      },
    ],
    features: [
      {
        title: "Self-evolution engine",
        description:
          "Weekly analysis of its own limitations. Proposes code changes with full diffs for your review and approval.",
        icon: GitBranch,
      },
      {
        title: "Computer use for development",
        description:
          "Runs your IDE, debugs in browser DevTools, tests in terminals. Full computer control for development workflows.",
        icon: Monitor,
      },
      {
        title: "Collective intelligence",
        description:
          "Learns from anonymized skills across all PulseAssist agents. The network gets smarter as more developers use it.",
        icon: Brain,
      },
      {
        title: "Tool mastery",
        description:
          "Teaches itself new software during downtime. Screenshots, experiments, builds muscle memory for unfamiliar tools.",
        icon: Wrench,
      },
      {
        title: "Architecture reasoning",
        description:
          "Uses Claude Opus for deep reasoning on complex architectural decisions. Not just code completion — system design.",
        icon: Cpu,
      },
      {
        title: "Continuous deployment",
        description:
          "Pushes code, runs tests, monitors deploys. Rolls back automatically if health checks fail.",
        icon: Zap,
      },
    ],
    timeline: [
      {
        day: "Day 1",
        title: "Environment setup",
        description:
          "Point your agent at your codebase. It maps the architecture, dependencies, and patterns. Asks clarifying questions.",
      },
      {
        day: "Week 1",
        title: "Supervised coding",
        description:
          "Handles tasks with your review. Learns your code style, naming conventions, testing philosophy.",
      },
      {
        day: "Week 4",
        title: "Self-improvement begins",
        description:
          "First self-evolution proposal lands. Your agent identified a limitation in how it handles async errors and wrote the fix.",
      },
      {
        day: "Month 3+",
        title: "Autonomous development",
        description:
          "Your agent ships features, fixes bugs, and evolves its own capabilities. You review diffs, not tasks.",
      },
    ],
    cta: "Upgrade your workflow",
  },
  {
    slug: "creator",
    icon: Palette,
    title: "Content Creator",
    headline: "Content that creates itself",
    subtitle:
      "AI-generated images, written copy, scheduled posts, engagement tracking — a full content pipeline that runs while you focus on being creative.",
    gradientFrom: "hsl(38 90% 58%)",
    gradientTo: "hsl(0 70% 55%)",
    painPoints: [
      {
        title: "Content creation is a full-time job",
        description:
          "Ideation, writing, image creation, formatting for each platform, scheduling, responding to comments. The pipeline never ends.",
      },
      {
        title: "Consistency kills creativity",
        description:
          "Posting daily means most of your energy goes to maintaining the schedule, not creating genuinely good work.",
      },
      {
        title: "AI content looks like AI content",
        description:
          "Generic prompts produce generic output. Without deep context about your brand, voice, and audience, AI tools create forgettable filler.",
      },
    ],
    features: [
      {
        title: "AI image generation",
        description:
          "Creates original images matched to your brand style. Product shots, illustrations, social graphics — production quality.",
        icon: ImagePlus,
      },
      {
        title: "Copywriting in your voice",
        description:
          "Learns your writing style, humor, and tone over time. Drafts that actually sound like you, not like a template.",
        icon: PenTool,
      },
      {
        title: "Multi-platform scheduling",
        description:
          "Instagram, X, LinkedIn, TikTok, YouTube — one content calendar, platform-specific formatting, automated posting.",
        icon: CalendarCheck,
      },
      {
        title: "Trend analysis",
        description:
          "Monitors trending topics in your niche. Suggests timely content ideas before the window closes.",
        icon: Lightbulb,
      },
      {
        title: "Engagement management",
        description:
          "Monitors comments and DMs. Drafts responses in your voice for approval. Never misses a conversation.",
        icon: Share2,
      },
      {
        title: "Performance analytics",
        description:
          "Tracks what works across platforms. Optimizes posting times, content types, and topics based on real data.",
        icon: BarChart3,
      },
    ],
    timeline: [
      {
        day: "Day 1",
        title: "Brand immersion",
        description:
          "Share your brand guidelines, voice notes, past content. Your agent studies everything to understand your creative identity.",
      },
      {
        day: "Week 1",
        title: "First content batch",
        description:
          "Your agent produces a week of content for review. You refine, it learns. The gap between draft and final shrinks fast.",
      },
      {
        day: "Week 4",
        title: "Autonomous pipeline",
        description:
          "Content calendar runs itself. You approve batches weekly instead of creating daily. Quality matches your standards.",
      },
      {
        day: "Month 3+",
        title: "Creative partner",
        description:
          "Your agent pitches original content ideas, experiments with new formats, and evolves the brand alongside you.",
      },
    ],
    cta: "Automate your content",
  },
];

export function getUseCaseBySlug(slug: string): UseCaseData | undefined {
  return useCases.find((uc) => uc.slug === slug);
}
