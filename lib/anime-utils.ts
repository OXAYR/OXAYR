"use client";

import { useRef, useEffect, useCallback, useState, type RefObject } from "react";
import { animate, stagger, type AnimationParams } from "animejs";

// ─── Scroll-triggered animation ─────────────────────────────────────────────

interface UseAnimeOnViewOptions {
  /** anime.js animation params (targets is set automatically) */
  animation: Omit<AnimationParams, "targets">;
  /** IntersectionObserver margin */
  margin?: string;
  /** Only trigger once */
  once?: boolean;
  /** Delay before starting (ms) */
  delay?: number;
}

/**
 * Triggers an anime.js animation when the element enters the viewport.
 * Respects prefers-reduced-motion.
 */
export function useAnimeOnView<T extends HTMLElement = HTMLDivElement>(
  options: UseAnimeOnViewOptions
): RefObject<T | null> {
  const ref = useRef<T>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect reduced motion
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      // Just make it visible immediately
      el.style.opacity = "1";
      el.style.transform = "none";
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && (!options.once || !hasAnimated.current)) {
          hasAnimated.current = true;

          const startDelay = options.delay ?? 0;
          setTimeout(() => {
            animate(el, options.animation);
          }, startDelay);

          if (options.once) observer.unobserve(el);
        }
      },
      { rootMargin: options.margin ?? "-80px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [options.animation, options.margin, options.once, options.delay]);

  return ref;
}

// ─── Stagger children on scroll ─────────────────────────────────────────────

interface UseStaggerOnViewOptions {
  /** CSS selector for child elements to stagger */
  childSelector: string;
  /** Animation params applied to each child */
  animation: Omit<AnimationParams, "targets">;
  /** Stagger delay between children (ms) */
  staggerDelay?: number;
  /** IntersectionObserver margin */
  margin?: string;
  once?: boolean;
}

export function useStaggerOnView<T extends HTMLElement = HTMLDivElement>(
  options: UseStaggerOnViewOptions
): RefObject<T | null> {
  const ref = useRef<T>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      el.querySelectorAll(options.childSelector).forEach((child) => {
        (child as HTMLElement).style.opacity = "1";
        (child as HTMLElement).style.transform = "none";
      });
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && (!options.once || !hasAnimated.current)) {
          hasAnimated.current = true;

          const children = el.querySelectorAll(options.childSelector);
          if (children.length > 0) {
            animate(children, {
              ...options.animation,
              delay: stagger(options.staggerDelay ?? 60),
            });
          }

          if (options.once) observer.unobserve(el);
        }
      },
      { rootMargin: options.margin ?? "-80px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [
    options.childSelector,
    options.animation,
    options.staggerDelay,
    options.margin,
    options.once,
  ]);

  return ref;
}

// ─── 3D Tilt on hover ──────────────────────────────────────────────────────

interface TiltState {
  rotateX: number;
  rotateY: number;
  isHovered: boolean;
}

/**
 * Subtle 3D tilt effect on mouse hover.
 * maxDeg controls intensity — keep it low (6-10) for minimal feel.
 */
export function useTilt3D<T extends HTMLElement = HTMLDivElement>(
  maxDeg: number = 8
): {
  ref: RefObject<T | null>;
  style: React.CSSProperties;
  handlers: {
    onMouseMove: (e: React.MouseEvent) => void;
    onMouseLeave: () => void;
  };
} {
  const ref = useRef<T>(null);
  const [tilt, setTilt] = useState<TiltState>({
    rotateX: 0,
    rotateY: 0,
    isHovered: false,
  });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      setTilt({
        rotateX: (0.5 - y) * maxDeg,
        rotateY: (x - 0.5) * maxDeg,
        isHovered: true,
      });
    },
    [maxDeg]
  );

  const handleMouseLeave = useCallback(() => {
    setTilt({ rotateX: 0, rotateY: 0, isHovered: false });
  }, []);

  const style: React.CSSProperties = {
    transform: `perspective(800px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
    transition: tilt.isHovered
      ? "transform 0.1s ease-out"
      : "transform 0.4s ease-out",
    transformStyle: "preserve-3d" as const,
    willChange: tilt.isHovered ? "transform" : "auto",
  };

  return {
    ref,
    style,
    handlers: {
      onMouseMove: handleMouseMove,
      onMouseLeave: handleMouseLeave,
    },
  };
}

// ─── Mouse parallax for depth layers ────────────────────────────────────────

interface ParallaxLayer {
  /** Depth multiplier — higher = moves more (further from viewer) */
  depth: number;
}

/**
 * Returns mouse-relative offset values for parallax depth.
 * Use on the hero or any full-viewport section.
 */
export function useMouseParallax(strength: number = 0.02) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId: number;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * strength * 100;
      targetY = (e.clientY / window.innerHeight - 0.5) * strength * 100;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      setOffset({ x: currentX, y: currentY });
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, [strength]);

  return offset;
}

/**
 * Computes a CSS transform string for a parallax depth layer.
 */
export function parallaxTransform(
  offset: { x: number; y: number },
  depth: number
): string {
  return `translate3d(${offset.x * depth}px, ${offset.y * depth}px, 0)`;
}

// ─── Presets ────────────────────────────────────────────────────────────────

/** Common animation presets — minimal, clean timings */
export const ANIME_PRESETS = {
  fadeUp: {
    opacity: [0, 1],
    translateY: [30, 0],
    duration: 700,
    easing: "easeOutCubic" as const,
  },
  fadeUp3D: {
    opacity: [0, 1],
    translateY: [40, 0],
    rotateX: [4, 0],
    duration: 800,
    easing: "easeOutCubic" as const,
  },
  scaleIn: {
    opacity: [0, 1],
    scale: [0.95, 1],
    duration: 600,
    easing: "easeOutCubic" as const,
  },
  slideInLeft: {
    opacity: [0, 1],
    translateX: [-30, 0],
    duration: 700,
    easing: "easeOutCubic" as const,
  },
} as const;
