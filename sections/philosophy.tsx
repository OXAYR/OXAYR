"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { SectionWrapper } from "@/components/section-wrapper";
import { GlowCard } from "@/components/glow-card";
import { Zap, Accessibility, Layers, Package, BarChart3, Bot } from "lucide-react";

const PRINCIPLES = [
  {
    icon: Zap,
    title: "Performance First",
    description:
      "Every millisecond matters. I measure Core Web Vitals, optimize critical rendering paths, and ship only what the user needs.",
    color: "rgba(34, 211, 238, 0.15)",
  },
  {
    icon: Accessibility,
    title: "Accessibility Matters",
    description:
      "Interfaces should work for everyone, not just the majority. Semantic HTML, ARIA, keyboard navigation — built in, not bolted on.",
    color: "rgba(52, 211, 153, 0.15)",
  },
  {
    icon: Layers,
    title: "Reusable Systems",
    description:
      "Components, not code. Systems, not scripts. I build design systems that scale across teams and products.",
    color: "rgba(167, 139, 250, 0.15)",
  },
  {
    icon: Package,
    title: "Ship Small",
    description:
      "Small PRs, fast feedback, continuous delivery. Ship increments that users can touch, not features that sit in staging.",
    color: "rgba(251, 146, 60, 0.15)",
  },
  {
    icon: BarChart3,
    title: "Measure Everything",
    description:
      "If you can't measure it, you can't improve it. Lighthouse, analytics, error tracking — observability drives decisions.",
    color: "rgba(244, 114, 182, 0.15)",
  },
  {
    icon: Bot,
    title: "AI as Amplifier",
    description:
      "AI doesn't replace thinking. It accelerates execution. I integrate AI tools into workflows to ship faster with higher quality.",
    color: "rgba(34, 211, 238, 0.15)",
  },
];

export function Philosophy() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <SectionWrapper
      id="philosophy"
      label="Engineering"
      title="How I Build Software"
    >
      <div ref={ref} className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {PRINCIPLES.map((principle, i) => (
          <motion.div
            key={principle.title}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              delay: i * 0.1,
              duration: 0.5,
              ease: [0.25, 0.46, 0.45, 0.94] as const,
            }}
          >
            <GlowCard className="h-full" glowColor={principle.color}>
              <principle.icon size={20} className="mb-4 text-text-secondary" />
              <h3 className="mb-2 text-base font-medium text-text-primary">
                {principle.title}
              </h3>
              <p className="text-sm leading-relaxed text-text-secondary">
                {principle.description}
              </p>
            </GlowCard>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
