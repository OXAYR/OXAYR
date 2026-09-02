"use client";

import { useRef, useEffect } from "react";
import { animate } from "animejs";
import { SectionWrapper } from "@/components/section-wrapper";
import { SITE_CONFIG } from "@/lib/constants";
import { Download, GraduationCap, Briefcase, Calendar } from "lucide-react";

export function Resume() {
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const card = el.querySelector(".resume-card");
      if (card) {
        (card as HTMLElement).style.opacity = "1";
        (card as HTMLElement).style.transform = "none";
      }
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          const card = el.querySelector(".resume-card");
          if (card) {
            animate(card, {
              opacity: [0, 1],
              translateY: [30, 0],
              duration: 700,
              easing: "easeOutCubic",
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
    <SectionWrapper id="resume" label="Resume" title="Background">
      <div ref={ref}>
        <div
          className="resume-card glass-card mx-auto max-w-2xl overflow-hidden rounded-2xl"
          style={{ opacity: 0 }}
        >
          {/* Header */}
          <div className="border-b border-white/[0.06] p-8">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-xl font-semibold text-text-primary">
                  {SITE_CONFIG.name}
                </h3>
                <p className="text-sm text-text-secondary">
                  {SITE_CONFIG.role} · {SITE_CONFIG.location}
                </p>
              </div>
              <a
                href="/resume/muhammad-uzair-resume.pdf"
                download
                className="inline-flex items-center gap-2 rounded-full bg-cyan/10 px-4 py-2 text-sm font-medium text-cyan transition-colors hover:bg-cyan/20"
              >
                <Download size={14} />
                Download PDF
              </a>
            </div>
          </div>

          {/* Timeline highlights */}
          <div className="p-8">
            <div className="space-y-6">
              {/* Experience summary */}
              <div>
                <div className="mb-3 flex items-center gap-2 text-sm font-medium text-text-primary">
                  <Briefcase size={14} className="text-cyan" />
                  Experience
                </div>
                <div className="space-y-3 pl-5">
                  {[
                    { role: "Software Engineer", company: "Folium AI", period: "2025–Present" },
                    { role: "Full Stack Developer", company: "Seven Eight Six Media", period: "2024–2025" },
                    { role: "Junior Software Engineer", company: "Teqniqe Tech", period: "2023–2024" },
                  ].map((job) => (
                    <div key={job.company} className="flex items-start justify-between">
                      <div>
                        <p className="text-sm text-text-primary">{job.role}</p>
                        <p className="text-xs text-text-secondary">{job.company}</p>
                      </div>
                      <span className="flex items-center gap-1 text-xs text-text-secondary/60">
                        <Calendar size={10} />
                        {job.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div>
                <div className="mb-3 flex items-center gap-2 text-sm font-medium text-text-primary">
                  <GraduationCap size={14} className="text-purple" />
                  Education
                </div>
                <div className="pl-5">
                  <p className="text-sm text-text-primary">
                    Bachelor&apos;s in Computer Science
                  </p>
                  <p className="text-xs text-text-secondary">
                    Government College University, Lahore · 2020–2024
                  </p>
                </div>
              </div>

              {/* Key skills */}
              <div>
                <p className="mb-2 text-xs font-medium uppercase tracking-wider text-text-secondary/60">
                  Core Technologies
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "React", "Next.js", "Vue", "TypeScript", "Django",
                    "Node.js", "TailwindCSS", "Python", "GraphQL", "Docker",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-white/[0.04] px-2.5 py-1 text-xs text-text-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
