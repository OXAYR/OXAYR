/**
 * Animation configuration — anime.js presets
 *
 * All Framer Motion and GSAP configs have been removed.
 * Use `lib/anime-utils.ts` for hooks and `animejs` directly for animations.
 */
export const ANIMATION_TIMING = {
  /** Standard section reveal duration */
  reveal: 700,
  /** Stagger delay between items */
  staggerDelay: 80,
  /** Fast micro-interaction */
  fast: 300,
  /** Standard easing */
  easing: "easeOutCubic" as const,
} as const;
