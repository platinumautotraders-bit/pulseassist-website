"use client";

import GradientDivider from "@/components/marketing/GradientDivider";
import AnimatedCounter from "@/components/marketing/AnimatedCounter";

const stats = [
  { target: 50000, suffix: "+", label: "Tasks Completed" },
  { target: 12000, suffix: "+", label: "Hours Saved" },
  { target: 99, suffix: "%", label: "Uptime" },
  { target: 40, suffix: "+", label: "Integrations" },
];

export default function HomeStats() {
  return (
    <section>
      <GradientDivider />
      <div
        className="px-6 py-16 sm:py-20"
        style={{ backgroundColor: "var(--bg-deep)" }}
      >
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-8 sm:grid-cols-4 sm:gap-12">
          {stats.map((s) => (
            <AnimatedCounter
              key={s.label}
              target={s.target}
              suffix={s.suffix}
              label={s.label}
            />
          ))}
        </div>
      </div>
      <GradientDivider />
    </section>
  );
}
