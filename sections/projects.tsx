"use client";

import { useRef, useEffect, MouseEvent as ReactMouseEvent } from "react";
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
            translateY: [40, 0], // Changed to vertical reveal for premium feel
            duration: 800,
            easing: "easeOutExpo",
            delay: stagger(100),
          });

          observer.unobserve(el);
        }
      },
      { rootMargin: "-80px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: ReactMouseEvent<HTMLAnchorElement>, el: HTMLElement) => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--mouse-x", `${x}px`);
    el.style.setProperty("--mouse-y", `${y}px`);
  };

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
          {PROJECTS.map((project, i) => {
            const accentColor = ACCENT_COLORS[i % ACCENT_COLORS.length];
            return (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="project-card group relative flex flex-col rounded-2xl border border-white/[0.04] bg-surface/40 backdrop-blur-md overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/50"
                style={{ opacity: 0 }}
                onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
              >
                {/* 1. Core Background Spotlight */}
                <div 
                  className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-500 group-hover:opacity-100 z-0"
                  style={{
                    background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), ${accentColor}10, transparent 40%)`
                  }}
                />
                
                {/* 2. Glowing Border Overlay (using WebkitMask) */}
                <div 
                  className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-500 group-hover:opacity-100 z-10"
                  style={{
                    background: `radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), ${accentColor}80, transparent 40%)`,
                    WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    WebkitMaskComposite: 'xor',
                    maskComposite: 'exclude',
                    padding: '1px'
                  }}
                />

                <div className="relative z-10 flex flex-col flex-1">
                  {/* Gradient header area */}
                  <div className="relative flex h-40 items-end p-5 overflow-hidden">
                    <div 
                      className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                      style={{ background: GRADIENT_PALETTES[i % GRADIENT_PALETTES.length] }}
                    />
                    {/* Dot pattern overlay */}
                    <div className="absolute inset-0 dot-pattern opacity-30 mix-blend-overlay" />

                    {/* Category badge */}
                    <span
                      className="relative z-10 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide backdrop-blur-md shadow-sm transition-transform duration-300 group-hover:scale-105"
                      style={{
                        backgroundColor: `${accentColor}15`,
                        color: accentColor,
                        border: `1px solid ${accentColor}30`,
                        boxShadow: `0 0 10px ${accentColor}10`
                      }}
                    >
                      {project.category}
                    </span>

                    {/* Year */}
                    <span className="relative z-10 ml-auto text-[11px] text-white/50 font-mono tracking-wider font-medium">
                      {project.year}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-6 bg-gradient-to-b from-transparent to-black/20">
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="text-xl font-semibold text-white/90 group-hover:text-white transition-colors duration-300">
                        {project.title}
                      </h3>
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.03] border border-white/[0.05] transition-all duration-300 group-hover:bg-white/[0.08] group-hover:border-white/[0.1] group-hover:rotate-45">
                        <ArrowUpRight
                          size={16}
                          className="text-white/40 transition-colors duration-300 group-hover:text-white"
                          style={{ color: accentColor }}
                        />
                      </div>
                    </div>

                    <p className="mb-6 line-clamp-3 text-[13px] leading-relaxed text-white/50 group-hover:text-white/70 transition-colors duration-300">
                      {project.challenge}
                    </p>

                    {/* Tech stack */}
                    <div className="mt-auto flex flex-wrap gap-2">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-white/[0.03] bg-white/[0.02] px-2.5 py-1 text-[10px] font-medium tracking-wide text-white/40 transition-all duration-300 group-hover:border-white/[0.08] group-hover:bg-white/[0.06] group-hover:text-white/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Performance wins preview */}
                  <div className="border-t border-white/[0.04] px-6 py-3.5 bg-black/40 backdrop-blur-md">
                    <div className="flex items-center gap-3">
                      <span className="relative flex h-2 w-2">
                        <span 
                          className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                          style={{ backgroundColor: accentColor }}
                        />
                        <span 
                          className="relative inline-flex rounded-full h-2 w-2"
                          style={{ backgroundColor: accentColor }}
                        />
                      </span>
                      <p className="text-[11px] font-medium tracking-wide text-white/60 truncate transition-colors duration-300 group-hover:text-white/90">
                        {project.performanceWins[0]}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
