"use client";

import { useRef, useEffect } from "react";
import { animate, stagger } from "animejs";
import { GlowCard } from "@/components/glow-card";
import { SectionWrapper } from "@/components/section-wrapper";
import { Bot, Zap, Code2, Gauge, FlaskConical, Rocket, CheckCircle2 } from "lucide-react";

const AI_TOOLS = [
  { name: "GitHub Copilot", description: "Inline completions & pair programming", icon: Code2 },
  { name: "Claude", description: "Architecture reviews & complex reasoning", icon: Bot },
  { name: "ChatGPT", description: "Rapid prototyping & exploration", icon: Zap },
  { name: "Prompt Engineering", description: "Systematic AI workflow design", icon: FlaskConical },
];

const AI_USES = [
  "Prototype faster — from idea to working code in hours, not days",
  "Improve DX — generate types, tests, and documentation systematically",
  "Automate repetitive tasks — boilerplate, migrations, refactors",
  "Increase iteration speed — more experiments per sprint",
  "Validate architectural decisions — explore tradeoffs before committing",
];

const METRICS = [
  { label: "Feature Delivery", value: "2×", sub: "faster", icon: Rocket },
  { label: "Code Quality", value: "↑", sub: "fewer defects", icon: CheckCircle2 },
  { label: "Experimentation", value: "3×", sub: "more iterations", icon: FlaskConical },
  { label: "Product Velocity", value: "Ship", sub: "weekly", icon: Gauge },
];

export function AIIdentity() {
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      el.querySelectorAll(".ai-animate").forEach((child) => {
        (child as HTMLElement).style.opacity = "1";
        (child as HTMLElement).style.transform = "none";
      });
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          // Tool cards
          animate(el.querySelectorAll(".ai-tool"), {
            opacity: [0, 1],
            translateY: [20, 0],
            duration: 600,
            easing: "easeOutCubic",
            delay: stagger(80),
          });

          // Uses block
          const usesBlock = el.querySelector(".ai-uses");
          if (usesBlock) {
            animate(usesBlock, {
              opacity: [0, 1],
              translateY: [20, 0],
              duration: 600,
              easing: "easeOutCubic",
              delay: 350,
            });
          }

          // Metric cards
          animate(el.querySelectorAll(".ai-metric"), {
            opacity: [0, 1],
            scale: [0.95, 1],
            duration: 500,
            easing: "easeOutCubic",
            delay: stagger(80, { start: 500 }),
          });

          observer.unobserve(el);
        }
      },
      { rootMargin: "-80px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <SectionWrapper
      id="ai"
      label="AI Workflow"
      title="Engineering with AI"
      description="I don't use AI to replace engineering. I use AI to amplify it."
    >
      <div ref={ref} className="space-y-12">
        {/* AI Tools */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AI_TOOLS.map((tool) => (
            <div key={tool.name} className="ai-tool" style={{ opacity: 0 }}>
              <GlowCard className="h-full">
                <tool.icon size={20} className="mb-3 text-cyan" />
                <h3 className="mb-1 text-sm font-medium text-text-primary">{tool.name}</h3>
                <p className="text-xs text-text-secondary">{tool.description}</p>
              </GlowCard>
            </div>
          ))}
        </div>

        {/* How I use AI */}
        <div
          className="ai-uses rounded-xl border border-white/[0.06] bg-surface p-6 md:p-8"
          style={{ opacity: 0 }}
        >
          <h3 className="mb-6 text-lg font-medium text-text-primary">
            How I use AI in production workflows
          </h3>
          <ul className="space-y-3">
            {AI_USES.map((use, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-text-secondary">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-cyan/70" />
                <span>{use}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {METRICS.map((metric) => (
            <div key={metric.label} className="ai-metric" style={{ opacity: 0 }}>
              <GlowCard glowColor="rgba(139, 92, 246, 0.12)">
                <metric.icon size={16} className="mb-3 text-purple" />
                <div className="mb-1 text-2xl font-semibold text-text-primary">{metric.value}</div>
                <div className="text-xs font-medium text-text-secondary">{metric.sub}</div>
                <div className="mt-1 text-[10px] uppercase tracking-wider text-text-secondary/60">
                  {metric.label}
                </div>
              </GlowCard>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
