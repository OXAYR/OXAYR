"use client";

import { motion, useInView, AnimatePresence } from "motion/react";
import { useRef, useState, useEffect, useCallback } from "react";
import { SectionWrapper } from "@/components/section-wrapper";
import { TESTIMONIALS } from "@/content/testimonials";
import { GlowCard } from "@/components/glow-card";
import { LinkedInIcon } from "@/components/icons";
import { Quote, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

export function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  // Auto-rotate every 6 seconds unless paused on hover
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  const current = TESTIMONIALS[currentIndex];

  return (
    <SectionWrapper
      id="testimonials"
      label="Endorsements"
      title="LinkedIn Recommendations"
      description="What architects, managers, and engineering peers say about working with me."
    >
      <div ref={ref} className="relative mx-auto max-w-3xl w-full">
        {/* Fixed Height Carousel Container (No layout shifts or resizing) */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative h-[420px] sm:h-[380px] md:h-[360px] w-full"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="h-full w-full"
            >
              <GlowCard
                className="h-full w-full p-6 md:p-8"
                glowColor="rgba(34, 211, 238, 0.15)"
              >
                {/* Upper Content Area */}
                <div className="flex flex-1 flex-col overflow-hidden pb-2">
                  {/* Header */}
                  <div className="mb-4 flex shrink-0 items-center justify-between">
                    <div className="flex items-center gap-2 text-cyan">
                      <Quote size={22} className="rotate-180 opacity-80" />
                      <span className="text-xs font-semibold tracking-wider uppercase text-text-secondary/70">
                        Recommendation {currentIndex + 1} of {TESTIMONIALS.length}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-xs text-text-secondary">
                      <LinkedInIcon width={13} height={13} className="text-[#0a66c2]" />
                      <span>Verified LinkedIn</span>
                    </div>
                  </div>

                  {/* Scrollable Quote text inside fixed space */}
                  <div className="flex-1 overflow-y-auto pr-1">
                    <p className="text-sm leading-relaxed text-text-secondary md:text-base italic">
                      &ldquo;{current.quote}&rdquo;
                    </p>
                  </div>
                </div>

                {/* Author Footer — Stationary Separator Pinned to Absolute Bottom with mt-auto */}
                <div className="mt-auto shrink-0 border-t border-white/[0.08] pt-4">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h4 className="text-base font-semibold text-text-primary">
                        {current.author}
                      </h4>
                      <p className="text-xs font-medium text-cyan">
                        {current.role}
                      </p>
                    </div>
                    <div className="flex flex-col sm:items-end text-xs text-text-secondary/60">
                      <span>{current.relationship}</span>
                      <span>{current.date}</span>
                    </div>
                  </div>
                </div>
              </GlowCard>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Navigation Controls & Indicators */}
        <div className="mt-8 flex items-center justify-between px-2">
          {/* Arrow buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={prevSlide}
              aria-label="Previous recommendation"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.04] text-text-secondary transition-all hover:border-white/[0.2] hover:bg-white/[0.08] hover:text-text-primary"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next recommendation"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.04] text-text-secondary transition-all hover:border-white/[0.2] hover:bg-white/[0.08] hover:text-text-primary"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Progress dots */}
          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === idx
                    ? "w-8 bg-cyan"
                    : "w-2 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>

          {/* Auto-play status badge */}
          <div className="hidden items-center gap-1.5 text-xs text-text-secondary/50 sm:flex">
            {isPaused ? <Pause size={12} /> : <Play size={12} className="animate-pulse text-cyan" />}
            <span>{isPaused ? "Paused" : "Auto-playing"}</span>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
