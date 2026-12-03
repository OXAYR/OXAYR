"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import type { SkillGroup } from "./skill-orbit";

const SkillOrbit = dynamic(() => import("./skill-orbit"), { ssr: false });

type Family = SkillGroup & { description: string };

/** The globe plus the readable list beside it; hovering or focusing a family turns the globe to that constellation. */
export function SkillGlobe({ toolkit }: { toolkit: Family[] }) {
  const root = useRef<HTMLDivElement>(null);
  const labels = useRef<HTMLDivElement>(null);
  const focus = useRef<number | null>(null);
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState<number | null>(null);
  const motion = !useReducedMotion();
  const choose = (i: number | null) => { focus.current = i; setCurrent(i); };

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "200px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="sw-skills-grid">
      <div ref={root} className="skill-globe" aria-hidden="true">
        <SkillOrbit groups={toolkit} labels={labels} focus={focus} motion={motion} active={visible} />
        <div ref={labels} className="skill-labels">
          {toolkit.flatMap((g, gi) => g.skills.map((s) => <span key={s} data-primary={gi === 0 || undefined}>{s}</span>))}
        </div>
        <p className="skill-hint">Drag to turn</p>
      </div>
      <ul className="sw-toolkit" onMouseLeave={() => choose(null)}>
        {toolkit.map(({ title, description, skills }, i) => (
          <li key={title} data-active={current === i || undefined} tabIndex={0} onMouseEnter={() => choose(i)} onFocus={() => choose(i)} onBlur={() => choose(null)}>
            <span className="sw-toolkit-no" aria-hidden="true">0{i + 1}</span>
            <h3>{title}</h3>
            <p>{description}</p>
            <p className="tags">{skills.join(" · ")}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
