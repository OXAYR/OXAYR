"use client";

import { useRef, useEffect } from "react";
import { animate } from "animejs";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { GitHubIcon } from "@/components/icons";
import { ArrowLeft, ExternalLink, CheckCircle2, Lightbulb, Layers, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Props {
  project: Project;
}

export function CaseStudyClient({ project }: Props) {
  const articleRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = articleRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      el.style.opacity = "1";
      el.style.transform = "none";
      return;
    }

    animate(el, {
      opacity: [0, 1],
      translateY: [30, 0],
      duration: 600,
      easing: "easeOutCubic",
    });
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Back link */}
      <div className="mx-auto max-w-4xl px-6 pt-8">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-text-primary"
        >
          <ArrowLeft size={14} />
          Back to Portfolio
        </Link>
      </div>

      <article
        ref={articleRef}
        className="mx-auto max-w-4xl px-6 py-16"
        style={{ opacity: 0 }}
      >
        {/* Header */}
        <header className="mb-16">
          <div className="mb-4 flex items-center gap-3">
            <Badge
              variant="secondary"
              className="border-white/[0.08] bg-white/[0.04] text-text-secondary"
            >
              {project.category}
            </Badge>
            <span className="text-sm text-text-secondary/60">{project.year}</span>
          </div>
          <h1 className="mb-4 text-4xl font-semibold tracking-tight text-text-primary md:text-5xl">
            {project.title}
          </h1>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-white/[0.04] px-2.5 py-1 text-xs text-text-secondary"
              >
                {tech}
              </span>
            ))}
          </div>
          {(project.liveUrl || project.githubUrl) && (
            <div className="mt-6 flex gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-2 text-sm text-text-secondary transition-colors hover:bg-white/[0.08] hover:text-text-primary"
                >
                  <ExternalLink size={14} />
                  Live Site
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-2 text-sm text-text-secondary transition-colors hover:bg-white/[0.08] hover:text-text-primary"
                >
                  <GitHubIcon width={14} height={14} />
                  Source Code
                </a>
              )}
            </div>
          )}
        </header>

        {/* Challenge */}
        <section className="mb-12">
          <div className="mb-4 flex items-center gap-2 text-sm font-medium text-cyan">
            <Layers size={16} />
            Challenge
          </div>
          <p className="text-base leading-relaxed text-text-secondary">
            {project.challenge}
          </p>
        </section>

        {/* Architecture */}
        <section className="mb-12">
          <div className="mb-4 flex items-center gap-2 text-sm font-medium text-purple">
            <Layers size={16} />
            Architecture
          </div>
          <p className="text-base leading-relaxed text-text-secondary">
            {project.architecture}
          </p>
        </section>

        {/* Performance Wins */}
        <section className="mb-12">
          <div className="mb-4 flex items-center gap-2 text-sm font-medium text-emerald-400">
            <Zap size={16} />
            Performance Wins
          </div>
          <ul className="space-y-3">
            {project.performanceWins.map((win, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-text-secondary">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-400/70" />
                <span>{win}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Lessons Learned */}
        <section className="mb-16">
          <div className="mb-4 flex items-center gap-2 text-sm font-medium text-amber-400">
            <Lightbulb size={16} />
            Lessons Learned
          </div>
          <ul className="space-y-3">
            {project.lessonsLearned.map((lesson, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-text-secondary">
                <Lightbulb size={16} className="mt-0.5 shrink-0 text-amber-400/70" />
                <span>{lesson}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Back */}
        <div className="border-t border-white/[0.06] pt-8">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-text-primary"
          >
            <ArrowLeft size={14} />
            Back to all projects
          </Link>
        </div>
      </article>
    </div>
  );
}
