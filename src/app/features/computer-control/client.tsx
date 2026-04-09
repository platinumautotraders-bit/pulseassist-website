"use client";

import {
  Monitor,
  Eye,
  MousePointer2,
  Keyboard,
  Globe,
  Camera,
  ShieldCheck,
  Layers,
  Clock,
  FileSearch,
  Paintbrush,
  Terminal,
} from "lucide-react";
import FeaturePageLayout from "@/components/marketing/FeaturePageLayout";

export default function ComputerControlClient() {
  return (
    <FeaturePageLayout
      icon={Monitor}
      title="Computer Control"
      subtitle="Your agent sees the screen, moves the mouse, types on the keyboard, and navigates any software — just like a human operator. Powered by Anthropic's Computer Use API."
      steps={[
        {
          icon: Eye,
          title: "Screen capture",
          description:
            "Your agent takes high-frequency screenshots to understand what's on screen. It reads text, identifies UI elements, and maps the layout in real-time.",
        },
        {
          icon: MousePointer2,
          title: "Interaction planning",
          description:
            "Claude analyzes the screen state and plans the sequence of clicks, keystrokes, and navigation needed to complete your task.",
        },
        {
          icon: Keyboard,
          title: "Execution",
          description:
            "Precise mouse movements, clicks, and keyboard input. Your agent fills forms, navigates menus, switches tabs, and operates any desktop or web application.",
        },
        {
          icon: Camera,
          title: "Verification",
          description:
            "After each action, a new screenshot confirms the result. If something unexpected happens, the agent adapts its plan. Every step is logged with screenshots.",
        },
      ]}
      capabilities={[
        {
          icon: Globe,
          title: "Full computer control",
          description:
            "Controls your screen, mouse, and keyboard. Navigate websites, fill forms, extract data, manage files. Anything you do on a computer, your agent handles.",
        },
        {
          icon: Paintbrush,
          title: "Desktop applications",
          description:
            "Excel, Photoshop, email clients, accounting software. Your agent operates native apps through the same screen interface you use.",
        },
        {
          icon: FileSearch,
          title: "Data extraction",
          description:
            "Scrape structured data from any website or application. Export to spreadsheets, databases, or your preferred format.",
        },
        {
          icon: Terminal,
          title: "Developer tools",
          description:
            "Run terminal commands, manage IDE workflows, debug in browser DevTools. Full development environment control.",
        },
        {
          icon: ShieldCheck,
          title: "Safety guardrails",
          description:
            "Never enters credentials on sensitive sites. Screenshots banking and payment pages for your review. All actions audit-logged.",
        },
        {
          icon: Layers,
          title: "Multi-task execution",
          description:
            "Up to 3 concurrent tasks with priority-based scheduling. Critical tasks preempt lower-priority work automatically.",
        },
      ]}
    />
  );
}
