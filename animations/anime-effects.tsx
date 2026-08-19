"use client";

import { useRef, useEffect, useCallback, useState } from "react";
import { animate, stagger } from "animejs";

/**
 * A row of animated shapes (like anime.js demos) that morph and stagger.
 * Used as a visual divider between sections.
 */
export function StaggerWave({
  count = 20,
  color = "#22d3ee",
}: {
  count?: number;
  color?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          const shapes = el.querySelectorAll(".wave-shape");

          animate(shapes, {
            translateY: [
              { value: -24, duration: 500, easing: "easeOutCubic" },
              { value: 0, duration: 600, easing: "easeInOutQuad" },
            ],
            scale: [
              { value: 1.4, duration: 500, easing: "easeOutCubic" },
              { value: 1, duration: 600, easing: "easeInOutQuad" },
            ],
            borderRadius: [
              { value: "2px", duration: 500 },
              { value: "50%", duration: 600 },
            ],
            backgroundColor: [
              { value: color, duration: 300 },
              { value: "rgba(255,255,255,0.08)", duration: 800 },
            ],
            opacity: [0, 1],
            delay: stagger(40, { from: "center" }),
          });

          observer.unobserve(el);
        }
      },
      { rootMargin: "-40px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [color]);

  return (
    <div
      ref={containerRef}
      className="flex items-center justify-center gap-2 py-12"
      aria-hidden="true"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="wave-shape h-2 w-2 rounded-full bg-white/[0.06]"
          style={{ opacity: 0 }}
        />
      ))}
    </div>
  );
}

/**
 * Morphing shape animation — a single SVG shape that continuously
 * morphs between different forms using anime.js.
 */
export function MorphShape({ className = "" }: { className?: string }) {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    // Morph between rounded shapes
    const shapes = [
      "M 50,10 C 80,10 90,30 90,50 C 90,70 80,90 50,90 C 20,90 10,70 10,50 C 10,30 20,10 50,10 Z",
      "M 50,5 C 75,5 95,25 95,50 C 95,75 75,95 50,95 C 25,95 5,75 5,50 C 5,25 25,5 50,5 Z",
      "M 50,15 C 85,15 85,40 85,50 C 85,60 85,85 50,85 C 15,85 15,60 15,50 C 15,40 15,15 50,15 Z",
    ];

    let currentShape = 0;

    const morphNext = () => {
      currentShape = (currentShape + 1) % shapes.length;
      animate(path, {
        d: shapes[currentShape],
        duration: 3000,
        easing: "easeInOutQuad",
        complete: morphNext,
      });
    };

    morphNext();
  }, []);

  return (
    <svg
      viewBox="0 0 100 100"
      className={`${className}`}
      fill="none"
    >
      <path
        ref={pathRef}
        d="M 50,10 C 80,10 90,30 90,50 C 90,70 80,90 50,90 C 20,90 10,70 10,50 C 10,30 20,10 50,10 Z"
        stroke="currentColor"
        strokeWidth="0.5"
        fill="none"
      />
    </svg>
  );
}

/**
 * Animated number counter — counts from 0 to target using anime.js.
 * Triggers when element enters viewport.
 */
export function AnimatedCounter({
  target,
  suffix = "",
  prefix = "",
  duration = 1500,
  className = "",
}: {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      el.textContent = `${prefix}${target}${suffix}`;
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          const obj = { value: 0 };
          animate(obj, {
            value: target,
            duration,
            easing: "easeOutCubic",
            update: () => {
              el.textContent = `${prefix}${Math.round(obj.value)}${suffix}`;
            },
          });

          observer.unobserve(el);
        }
      },
      { rootMargin: "-40px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, suffix, prefix, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}0{suffix}
    </span>
  );
}

/**
 * Text scramble/reveal effect — characters decode from random symbols
 * to the actual text. Inspired by anime.js scrambleText.
 */
export function ScrambleText({
  text,
  className = "",
  tag: Tag = "span",
}: {
  text: string;
  className?: string;
  tag?: "span" | "h1" | "h2" | "h3" | "p" | "div";
}) {
  const ref = useRef<HTMLElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      el.textContent = text;
      return;
    }

    el.textContent = "";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          const chars = "!@#$%^&*()_+-=[]{}|;:,./<>?~`01";
          const finalChars = text.split("");
          let iteration = 0;
          const maxIterations = text.length * 3;

          const interval = setInterval(() => {
            el.textContent = finalChars
              .map((char, i) => {
                if (char === " ") return " ";
                if (iteration / 3 > i) return char;
                return chars[Math.floor(Math.random() * chars.length)];
              })
              .join("");

            iteration++;
            if (iteration >= maxIterations) {
              clearInterval(interval);
              el.textContent = text;
            }
          }, 30);

          observer.unobserve(el);
        }
      },
      { rootMargin: "-40px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [text]);

  return <Tag ref={ref as any} className={className} />;
}
