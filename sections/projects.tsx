"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { SectionWrapper } from "@/components/section-wrapper";
import { PROJECTS } from "@/content/projects";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <SectionWrapper
      id="work"
      label="Selected Work"
      title="Projects"
      description="Case studies from production systems — not tutorials, not toy apps."
    >
      <div ref={ref} className="space-y-4">
        {PROJECTS.map((project, i) => (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              delay: i * 0.1,
              duration: 0.5,
              ease: [0.25, 0.46, 0.45, 0.94] as const,
            }}
          >
            <Link
              href={`/projects/${project.slug}`}
              className="group flex flex-col gap-4 rounded-xl border border-white/[0.06] bg-surface p-6 transition-all hover:border-white/[0.1] hover:bg-surface-hover md:flex-row md:items-center md:justify-between md:p-8"
            >
              <div className="flex-1">
                <div className="mb-2 flex items-center gap-3">
                  <h3 className="text-lg font-medium text-text-primary group-hover:text-cyan transition-colors">
                    {project.title}
                  </h3>
                  <span className="rounded-md bg-white/[0.04] px-2 py-0.5 text-xs text-text-secondary/60">
                    {project.category}
                  </span>
                </div>
                <p className="mb-3 line-clamp-2 max-w-xl text-sm text-text-secondary">
                  {project.challenge}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-white/[0.04] px-2 py-0.5 text-[11px] text-text-secondary/70"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-text-secondary group-hover:text-cyan transition-colors">
                <span className="hidden md:inline">View Case Study</span>
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
