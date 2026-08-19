"use client";

import { useRef, useEffect } from "react";
import { animate, stagger } from "animejs";
import { SectionWrapper } from "@/components/section-wrapper";
import { PROJECTS } from "@/content/projects";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const GRADIENT_PALETTES = [
  "linear-gradient(135deg, rgba(34,211,238,0.12) 0%, rgba(139,92,246,0.08) 100%)",
  "linear-gradient(135deg, rgba(139,92,246,0.12) 0%, rgba(244,114,182,0.08) 100%)",
  "linear-gradient(135deg, rgba(52,211,153,0.12) 0%, rgba(34,211,238,0.08) 100%)",
  "linear-gradient(135deg, rgba(251,146,60,0.12) 0%, rgba(139,92,246,0.08) 100%)",
  "linear-gradient(135deg, rgba(244,114,182,0.12) 0%, rgba(251,191,36,0.08) 100%)",
  "linear-gradient(135deg, rgba(34,211,238,0.12) 0%, rgba(52,211,153,0.08) 100%)",
];

const ACCENT_COLORS = [
  "#22d3ee", "#a78bfa", "#34d399", "#fb923c", "#f472b6", "#22d3ee",
];

export function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      el.querySelectorAll(".project-card").forEach((child) => {
        (child as HTMLElement).style.opacity = "1";
        (child as HTMLElement).style.transform = "none";
      });
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          animate(el.querySelectorAll(".project-card"), {
            opacity: [0, 1],
            translateX: [60, 0],
            duration: 700,
            easing: "easeOutCubic",
            delay: stagger(120),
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
      id="work"
      label="Selected Work"
      title="Projects"
      description="Case studies from production systems — not tutorials, not toy apps."
    >
      <div ref={ref}>
        {/* Responsive grid container — no card clipping */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, i) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="project-card group relative flex flex-col rounded-2xl border border-white/[0.06] bg-surface/80 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:border-white/[0.18] hover:bg-surface hover:shadow-2xl hover:shadow-cyan/10 hover:-translate-y-1"
              style={{ opacity: 0 }}
            >
              {/* Gradient header area */}
              <div
                className="relative flex h-36 items-end p-5"
                style={{ background: GRADIENT_PALETTES[i % GRADIENT_PALETTES.length] }}
              >
                {/* Dot pattern overlay */}
                <div className="absolute inset-0 dot-pattern opacity-30" />

                {/* Category badge */}
                <span
                  className="relative z-10 rounded-full px-3 py-1 text-xs font-medium backdrop-blur-sm"
                  style={{
                    backgroundColor: `${ACCENT_COLORS[i % ACCENT_COLORS.length]}20`,
                    color: ACCENT_COLORS[i % ACCENT_COLORS.length],
                    border: `1px solid ${ACCENT_COLORS[i % ACCENT_COLORS.length]}30`,
                  }}
                >
                  {project.category}
                </span>

                {/* Year */}
                <span className="relative z-10 ml-auto text-xs text-text-secondary/60 font-mono">
                  {project.year}
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-text-primary group-hover:text-cyan transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    size={18}
                    className="text-text-secondary/40 transition-all group-hover:text-cyan group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>

                <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-text-secondary">
                  {project.challenge}
                </p>

                {/* Tech stack */}
                <div className="mt-auto flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-white/[0.04] px-2 py-0.5 text-[11px] text-text-secondary/70 transition-colors group-hover:bg-white/[0.08] group-hover:text-text-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Performance wins preview */}
              <div className="border-t border-white/[0.04] px-6 py-3 bg-black/20">
                <p className="text-[11px] text-text-secondary/60 truncate">
                  ⚡ {project.performanceWins[0]}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
