"use client";

import { useRef, useEffect } from "react";
import { animate } from "animejs";

/**
 * Glow beam divider — a horizontal light beam that draws itself
 * across the viewport as you scroll past it.
 */
export function SectionDivider({ color = "#22d3ee" }: { color?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      const beam = el.querySelector(".beam-line") as HTMLElement;
      if (beam) beam.style.transform = "scaleX(1)";
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          // Main beam draws in from center
          const beam = el.querySelector(".beam-line");
          if (beam) {
            animate(beam, {
              scaleX: [0, 1],
              opacity: [0, 1],
              duration: 1200,
              easing: "easeInOutQuart",
            });
          }

          // Center diamond pulses
          const diamond = el.querySelector(".beam-diamond");
          if (diamond) {
            animate(diamond, {
              scale: [0, 1],
              opacity: [0, 1],
              rotate: [0, 45],
              duration: 600,
              easing: "easeOutBack",
              delay: 400,
            });
          }

          // Side dots
          const dots = el.querySelectorAll(".beam-dot");
          if (dots.length) {
            animate(dots, {
              scale: [0, 1],
              opacity: [0, 0.6],
              duration: 400,
              easing: "easeOutCubic",
              delay: 800,
            });
          }

          observer.unobserve(el);
        }
      },
      { rootMargin: "-20px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const secondaryColor = color === "#22d3ee" ? "#a78bfa" : "#22d3ee";

  return (
    <div
      ref={ref}
      className="relative mx-auto flex max-w-6xl items-center justify-center py-8"
      aria-hidden="true"
    >
      {/* Main glow beam line */}
      <div
        className="beam-line relative h-px w-full"
        style={{
          transform: "scaleX(0)",
          background: `linear-gradient(90deg, transparent 0%, ${color}66 15%, ${color} 50%, ${secondaryColor}66 85%, transparent 100%)`,
          boxShadow: `0 0 10px ${color}40, 0 0 30px ${color}15`,
        }}
      />

      {/* Center diamond accent */}
      <div
        className="beam-diamond absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ opacity: 0 }}
      >
        <div
          className="h-2 w-2 rotate-45"
          style={{
            backgroundColor: color,
            boxShadow: `0 0 8px ${color}80, 0 0 20px ${color}40`,
          }}
        />
      </div>

      {/* Side accent dots */}
      <div
        className="beam-dot absolute left-[15%] top-1/2 h-1 w-1 -translate-y-1/2 rounded-full"
        style={{ backgroundColor: color, opacity: 0 }}
      />
      <div
        className="beam-dot absolute right-[15%] top-1/2 h-1 w-1 -translate-y-1/2 rounded-full"
        style={{ backgroundColor: secondaryColor, opacity: 0 }}
      />
    </div>
  );
}
