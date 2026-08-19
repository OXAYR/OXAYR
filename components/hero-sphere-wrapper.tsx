"use client";

import dynamic from "next/dynamic";

const HeroSphere = dynamic(
  () =>
    import("@/animations/hero-sphere").then((m) => ({
      default: m.HeroSphere,
    })),
  { ssr: false }
);

export function HeroSphereWrapper() {
  return <HeroSphere />;
}
