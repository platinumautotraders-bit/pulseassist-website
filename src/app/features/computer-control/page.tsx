import type { Metadata } from "next";
import ComputerControlClient from "./client";

export const metadata: Metadata = {
  title: "Computer Control",
  description:
    "Full screen, mouse, and keyboard control via Anthropic Computer Use API. Your agent sees what you see and can operate any software autonomously.",
  openGraph: {
    title: "Computer Control — PulseAssist",
    description:
      "Autonomous computer control. Screen reading, mouse movement, keyboard input, browser automation — powered by Anthropic Computer Use.",
  },
};

export default function ComputerControlPage() {
  return <ComputerControlClient />;
}
