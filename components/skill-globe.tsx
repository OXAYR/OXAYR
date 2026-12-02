"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import type { SkillGroup } from "./skill-orbit";

const SkillOrbit = dynamic(() => import("./skill-orbit"), { ssr: false });

/** Decorative WebGL globe; the same skills stay readable as the list beside it, so it is aria-hidden. */
export function SkillGlobe({ groups }: { groups: SkillGroup[] }) {
  const root = useRef<HTMLDivElement>(null);
  const labels = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const motion = !useReducedMotion();

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { rootMargin: "200px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={root} className="skill-globe" aria-hidden="true">
      <SkillOrbit groups={groups} labels={labels} motion={motion} active={active} />
      <div ref={labels} className="skill-labels">
        {groups.flatMap((g, gi) => g.skills.map((s) => <span key={s} data-primary={gi === 0 || undefined}>{s}</span>))}
      </div>
      <p className="skill-hint">Drag to turn</p>
    </div>
  );
}
