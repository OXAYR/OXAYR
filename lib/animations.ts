export const ANIMATION_CONFIG = {
  /** Default spring for UI elements */
  spring: {
    type: "spring" as const,
    stiffness: 300,
    damping: 30,
  },
  /** Gentle spring for larger elements */
  gentleSpring: {
    type: "spring" as const,
    stiffness: 150,
    damping: 25,
  },
  /** Reveal animation for sections */
  reveal: {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
  /** Stagger children */
  stagger: {
    animate: { transition: { staggerChildren: 0.1 } },
  },
  /** Fade in */
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.5 },
  },
  /** Scale up */
  scaleUp: {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
} as const;

export const GSAP_DEFAULTS = {
  scrollTrigger: {
    start: "top 85%",
    end: "bottom 15%",
    toggleActions: "play none none reverse" as const,
  },
  duration: 0.8,
  ease: "power3.out",
  stagger: 0.1,
} as const;
