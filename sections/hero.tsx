"use client";

import { motion, type Variants } from "motion/react";
import dynamic from "next/dynamic";
import { Badge } from "@/components/ui/badge";
import { SITE_CONFIG, TECH_BADGES } from "@/lib/constants";
import { GitHubIcon } from "@/components/icons";
import { MapPin, Briefcase, ArrowDown, FileText } from "lucide-react";

const NeuralMesh = dynamic(
  () => import("@/animations/neural-mesh").then((m) => m.NeuralMesh),
  { ssr: false }
);

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.3 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const } },
};

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern" />
      <NeuralMesh />

      {/* Content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto max-w-5xl px-6 text-center"
      >
        {/* Status badge */}
        <motion.div variants={item} className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-4 py-2 text-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="text-text-secondary">
            {SITE_CONFIG.role} at{" "}
            <span className="text-text-primary font-medium">{SITE_CONFIG.company}</span>
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={item}
          className="mb-2 text-lg font-medium tracking-wide text-text-secondary"
        >
          {SITE_CONFIG.name}
        </motion.h1>

        {/* Headline */}
        <motion.h2
          variants={item}
          className="mx-auto mb-6 max-w-4xl text-4xl font-semibold leading-[1.15] tracking-tight text-text-primary md:text-5xl lg:text-6xl"
        >
          Building interfaces that feel{" "}
          <span className="text-gradient">human</span>, perform at{" "}
          <span className="text-gradient">scale</span>, and leverage AI to{" "}
          <span className="text-gradient">ship faster</span>.
        </motion.h2>

        {/* Subheadline */}
        <motion.p
          variants={item}
          className="mx-auto mb-8 max-w-2xl text-lg text-text-secondary"
        >
          Software Engineer specializing in Next.js, React, Vue, TypeScript and
          AI-assisted development.
        </motion.p>

        {/* Meta info */}
        <motion.div
          variants={item}
          className="mb-8 flex flex-wrap items-center justify-center gap-4 text-sm text-text-secondary"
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
        </motion.div>

        {/* Tech badges */}
        <motion.div
          variants={item}
          className="mb-10 flex flex-wrap justify-center gap-2"
        >
          {TECH_BADGES.map((tech) => (
            <Badge
              key={tech}
              variant="secondary"
              className="border-white/[0.08] bg-white/[0.04] text-text-secondary hover:bg-white/[0.08] hover:text-text-primary transition-colors"
            >
              {tech}
            </Badge>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          variants={item}
          className="flex flex-wrap justify-center gap-3"
        >
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full bg-text-primary px-6 py-3 text-sm font-medium text-background transition-all hover:bg-white/90 hover:shadow-lg hover:shadow-white/5"
          >
            View Work
            <ArrowDown size={14} />
          </a>
          <a
            href="#skills"
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-6 py-3 text-sm font-medium text-text-primary transition-all hover:bg-white/[0.08]"
          >
            Explore Architecture
          </a>
          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-5 py-3 text-sm font-medium text-text-secondary transition-all hover:bg-white/[0.08] hover:text-text-primary"
          >
            <GitHubIcon width={16} height={16} />
          </a>
          <a
            href="/resume/muhammad-uzair-resume.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-5 py-3 text-sm font-medium text-text-secondary transition-all hover:bg-white/[0.08] hover:text-text-primary"
          >
            <FileText size={16} />
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-8 w-5 items-start justify-center rounded-full border border-white/[0.15] p-1"
        >
          <div className="h-1.5 w-1 rounded-full bg-white/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
