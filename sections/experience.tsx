"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { SectionWrapper } from "@/components/section-wrapper";
import { EXPERIENCE } from "@/content/experience";
import { Badge } from "@/components/ui/badge";
import { TrendingUp } from "lucide-react";

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <SectionWrapper
      id="experience"
      label="Career"
      title="Experience"
      description="Building production software across AI, media, and enterprise."
    >
      <div ref={ref} className="relative">
        {/* Vertical line */}
        <div className="absolute left-0 top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-white/[0.08] to-transparent md:left-8 md:block" />

        <div className="space-y-12">
          {EXPERIENCE.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{
                delay: i * 0.2,
                duration: 0.6,
                ease: [0.25, 0.46, 0.45, 0.94] as const,
              }}
              className="relative md:pl-20"
            >
              {/* Timeline dot */}
              <div className="absolute left-0 top-2 hidden md:left-[29px] md:block">
                <div className={`h-3 w-3 rounded-full border-2 ${
                  exp.current
                    ? "border-cyan bg-cyan/30"
                    : "border-white/20 bg-surface"
                }`} />
              </div>

              <div className="rounded-xl border border-white/[0.06] bg-surface p-6 transition-colors hover:border-white/[0.1] hover:bg-surface-hover">
                {/* Header */}
                <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-lg font-medium text-text-primary">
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

                {/* Impact metrics */}
                <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {exp.impact.map((imp, j) => (
                    <div
                      key={j}
                      className="flex items-start gap-2 rounded-lg bg-white/[0.02] p-3"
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
                      className="rounded-md bg-white/[0.04] px-2 py-0.5 text-xs text-text-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
