"use client";

import { useRef, useEffect } from "react";
import { stagger, createTimeline } from "animejs";
import dynamic from "next/dynamic";
import { Badge } from "@/components/ui/badge";
import { SITE_CONFIG, TECH_BADGES } from "@/lib/constants";
import { GitHubIcon } from "@/components/icons";
import { MapPin, Briefcase, ArrowDown, FileText } from "lucide-react";
import { ScrambleText } from "@/animations/anime-effects";

const HeroSphere = dynamic(
  () =>
    import("@/animations/hero-sphere").then((m) => ({
      default: m.HeroSphere,
    })),
  { ssr: false }
);

export function Hero() {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      el.querySelectorAll("[style*='opacity: 0']").forEach((child) => {
        (child as HTMLElement).style.opacity = "1";
        (child as HTMLElement).style.transform = "none";
      });
      return;
    }

    // Orchestrated entrance timeline
    const tl = createTimeline({
      defaults: {
        ease: "easeOutCubic",
      },
    });

    // 1. Status badge drops in
    tl.add(el.querySelectorAll(".hero-badge"), {
      opacity: [0, 1],
      translateY: [-20, 0],
      scale: [0.9, 1],
      duration: 500,
    }, 200);

    // 2. Name scrambles in
    tl.add(el.querySelectorAll(".hero-name"), {
      opacity: [0, 1],
      translateY: [30, 0],
      duration: 600,
    }, 400);

    // 3. Headline words — each word animates with 3D rotation
    tl.add(el.querySelectorAll(".hero-word"), {
      opacity: [0, 1],
      translateY: [50, 0],
      rotateX: [40, 0],
      duration: 800,
      delay: stagger(60),
    }, 500);

    // 4. Subheadline
    tl.add(el.querySelectorAll(".hero-sub"), {
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 600,
    }, 900);

    // 5. Meta info
    tl.add(el.querySelectorAll(".hero-meta"), {
      opacity: [0, 1],
      translateY: [15, 0],
      duration: 500,
    }, 1000);

    // 6. Tech badges stagger in with scale pop
    tl.add(el.querySelectorAll(".hero-tech"), {
      opacity: [0, 1],
      scale: [0.8, 1],
      duration: 400,
      delay: stagger(30),
    }, 1100);

    // 7. CTA buttons slide up
    tl.add(el.querySelectorAll(".hero-cta"), {
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 500,
      delay: stagger(80),
    }, 1300);

    // 8. Scroll indicator fades in
    tl.add(el.querySelectorAll(".hero-scroll"), {
      opacity: [0, 0.6],
      translateY: [10, 0],
      duration: 600,
    }, 1600);
  }, []);

  // Split headline into segments for per-word animation
  const headlineSegments = [
    { text: "Building interfaces that feel ", highlight: false },
    { text: "human", highlight: true },
    { text: ", perform at ", highlight: false },
    { text: "scale", highlight: true },
    { text: ", and leverage AI to ", highlight: false },
    { text: "ship faster", highlight: true },
    { text: ".", highlight: false },
  ];

  return (
    <section ref={contentRef} className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Holographic particle sphere background accent */}
      <HeroSphere />

      {/* Content overlay */}
      <div className="relative z-20 mx-auto max-w-5xl px-6 text-center">
        {/* Status badge */}
        <div
          className="hero-badge mb-8 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-black/60 px-4 py-2 text-sm backdrop-blur-md"
          style={{ opacity: 0 }}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="text-text-secondary">
            {SITE_CONFIG.role} at{" "}
            <span className="font-medium text-text-primary">
              {SITE_CONFIG.company}
            </span>
          </span>
        </div>

        {/* Name — scramble text decode */}
        <div className="hero-name mb-2" style={{ opacity: 0 }}>
          <ScrambleText
            text={SITE_CONFIG.name}
            tag="h1"
            className="text-lg font-medium tracking-wide text-text-secondary"
          />
        </div>

        {/* Headline — per-word 3D entrance */}
        <h2
          className="mx-auto mb-6 max-w-4xl text-4xl font-semibold leading-[1.15] tracking-tight text-text-primary md:text-5xl lg:text-6xl"
          style={{ perspective: "600px" }}
        >
          {headlineSegments.map((seg, i) =>
            seg.highlight ? (
              <span
                key={i}
                className="hero-word inline-block text-shimmer"
                style={{ opacity: 0, transformOrigin: "bottom center" }}
              >
                {seg.text}
              </span>
            ) : (
              <span key={i} className="hero-word inline" style={{ opacity: 0 }}>
                {seg.text}
              </span>
            )
          )}
        </h2>

        {/* Subheadline */}
        <p
          className="hero-sub mx-auto mb-8 max-w-2xl text-lg text-text-secondary"
          style={{ opacity: 0 }}
        >
          Software Engineer specializing in Next.js, React, Vue, TypeScript and
          AI-assisted development.
        </p>

        {/* Meta info */}
        <div
          className="hero-meta mb-8 flex flex-wrap items-center justify-center gap-4 text-sm text-text-secondary"
          style={{ opacity: 0 }}
        >
          <span className="flex items-center gap-1.5">
            <MapPin size={14} className="text-cyan" />
            {SITE_CONFIG.location}
          </span>
          <span className="h-3 w-px bg-white/10" />
          <span className="flex items-center gap-1.5">
            <Briefcase size={14} className="text-cyan" />
            {SITE_CONFIG.experience} Years Experience
          </span>
        </div>

        {/* Tech badges — scale stagger */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {TECH_BADGES.map((tech) => (
            <Badge
              key={tech}
              variant="secondary"
              className="hero-tech border-white/[0.08] bg-black/40 text-text-secondary backdrop-blur-sm transition-colors hover:bg-white/[0.08] hover:text-text-primary"
              style={{ opacity: 0 }}
            >
              {tech}
            </Badge>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="#work"
            className="hero-cta group inline-flex items-center gap-2 rounded-full bg-text-primary px-6 py-3 text-sm font-medium text-background transition-all hover:bg-white/90 hover:shadow-lg hover:shadow-cyan/10 hover:scale-[1.03]"
            style={{ opacity: 0 }}
          >
            View Work
            <ArrowDown size={14} className="transition-transform group-hover:translate-y-0.5" />
          </a>
          <a
            href="#skills"
            className="hero-cta inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-black/40 px-6 py-3 text-sm font-medium text-text-primary backdrop-blur-sm transition-all hover:bg-white/[0.08] hover:border-white/[0.2] hover:scale-[1.03]"
            style={{ opacity: 0 }}
          >
            Explore Architecture
          </a>
          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-cta inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-black/40 px-5 py-3 text-sm font-medium text-text-secondary backdrop-blur-sm transition-all hover:bg-white/[0.08] hover:text-text-primary hover:scale-[1.05]"
            style={{ opacity: 0 }}
          >
            <GitHubIcon width={16} height={16} />
          </a>
          <a
            href="/resume/muhammad-uzair-resume.pdf"
            className="hero-cta inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-black/40 px-5 py-3 text-sm font-medium text-text-secondary backdrop-blur-sm transition-all hover:bg-white/[0.08] hover:text-text-primary hover:scale-[1.05]"
            style={{ opacity: 0 }}
          >
            <FileText size={16} />
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2"
        style={{ opacity: 0 }}
      >
        <div className="flex h-8 w-5 items-start justify-center rounded-full border border-white/[0.15] p-1">
          <div className="h-1.5 w-1 animate-bounce rounded-full bg-white/40" />
        </div>
      </div>
    </section>
  );
}
