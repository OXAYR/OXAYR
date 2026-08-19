"use client";

import { useRef, useEffect } from "react";
import { animate, stagger } from "animejs";
import { SectionWrapper } from "@/components/section-wrapper";
import { EXPERIENCE } from "@/content/experience";
import { Badge } from "@/components/ui/badge";
import { TrendingUp } from "lucide-react";
import { AnimatedCounter } from "@/animations/anime-effects";

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      el.querySelectorAll(".exp-card, .exp-line-inner, .exp-dot").forEach((child) => {
        (child as HTMLElement).style.opacity = "1";
        (child as HTMLElement).style.transform = "none";
      });
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          // Draw the timeline line
          const line = el.querySelector(".exp-line-inner");
          if (line) {
            animate(line, {
              scaleY: [0, 1],
              opacity: [0, 1],
              duration: 1500,
              easing: "easeInOutQuart",
            });
          }

          // Timeline dots appear with ripple
          animate(el.querySelectorAll(".exp-dot"), {
            scale: [0, 1],
            opacity: [0, 1],
            duration: 500,
            easing: "easeOutBack",
            delay: stagger(200, { start: 300 }),
          });

          // Cards slide in
          animate(el.querySelectorAll(".exp-card"), {
            opacity: [0, 1],
            translateX: [-30, 0],
            translateY: [15, 0],
            duration: 700,
            easing: "easeOutCubic",
            delay: stagger(200, { start: 400 }),
          });

          // Pulse the current job dot
          const activeDot = el.querySelector(".exp-dot-active");
          if (activeDot) {
            animate(activeDot, {
              scale: [1, 1.3, 1],
              duration: 1500,
              easing: "easeInOutQuad",
              loop: true,
            });
          }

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
      id="experience"
      label="Career"
      title="Experience"
      description="Building production software across AI, media, and enterprise."
    >
      <div ref={ref} className="relative">
        {/* Animated vertical glow line track */}
        <div className="absolute left-[20px] top-4 bottom-4 hidden w-[2px] -translate-x-1/2 rounded-full bg-white/[0.05] md:block">
          <div
            className="exp-line-inner absolute inset-x-0 top-0 origin-top rounded-full"
            style={{
              height: "100%",
              background: "linear-gradient(180deg, #22d3ee 0%, #a78bfa 40%, transparent 100%)",
              boxShadow: "0 0 10px rgba(34, 211, 238, 0.4)",
              opacity: 0,
              transform: "scaleY(0)",
            }}
          />
        </div>

        <div className="space-y-12">
          {EXPERIENCE.map((exp) => (
            <div
              key={exp.id}
              className="exp-card relative md:pl-[60px]"
              style={{ opacity: 0 }}
            >
              {/* Timeline dot */}
              <div className="absolute left-[20px] top-6 hidden -translate-x-1/2 md:block">
                <div
                  className={`exp-dot relative flex h-4 w-4 items-center justify-center rounded-full border border-white/20 bg-surface shadow-sm transition-all duration-500`}
                  style={{
                    opacity: 0,
                  }}
                >
                  {/* Inner glowing core for active, or subtle core for inactive */}
                  <div
                    className={`h-2 w-2 rounded-full ${
                      exp.current
                        ? "bg-cyan shadow-[0_0_8px_2px_rgba(34,211,238,0.6)]"
                        : "bg-white/20"
                    }`}
                  />
                  {exp.current && (
                    <div className="absolute inset-0 rounded-full border border-cyan/40 animate-ping opacity-50" />
                  )}
                </div>
              </div>

              <div className="group rounded-xl border border-white/[0.06] bg-surface p-6 transition-all duration-300 hover:border-white/[0.12] hover:bg-surface-hover hover:shadow-lg hover:shadow-cyan/[0.03]">
                {/* Header */}
                <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-lg font-medium text-text-primary group-hover:text-cyan transition-colors">
                      {exp.company}
                    </h3>
                    <p className="text-sm text-text-secondary">{exp.role}</p>
                  </div>
                  <Badge
                    variant="secondary"
                    className={`w-fit border-white/[0.08] text-xs ${
                      exp.current
                        ? "bg-cyan/10 text-cyan border-cyan/20"
                        : "bg-white/[0.04] text-text-secondary"
                    }`}
                  >
                    {exp.period}
                  </Badge>
                </div>

                <p className="mb-4 text-sm text-text-secondary">
                  {exp.description}
                </p>

                {/* Impact metrics with animated counters */}
                <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {exp.impact.map((imp, j) => (
                    <div
                      key={j}
                      className="flex items-start gap-2 rounded-lg bg-white/[0.02] p-3 transition-colors group-hover:bg-white/[0.04]"
                    >
                      <TrendingUp size={14} className="mt-0.5 shrink-0 text-cyan/70" />
                      <div>
                        <span className="text-sm font-medium text-text-primary">
                          {imp.metric}
                        </span>
                        <p className="text-xs text-text-secondary">
                          {imp.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-white/[0.04] px-2 py-0.5 text-xs text-text-secondary transition-colors group-hover:bg-white/[0.06]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
