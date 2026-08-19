"use client";

import dynamic from "next/dynamic";

const CursorParticles = dynamic(
  () =>
    import("@/components/cursor-particles").then((m) => ({
      default: m.CursorParticles,
    })),
  { ssr: false }
);

/**
 * Client wrapper for CursorParticles so it can be used
 * inside server components (page.tsx).
 * Only renders on desktop (hidden on touch devices via media query check).
 */
export function CursorParticlesWrapper() {
  return <CursorParticles />;
}
