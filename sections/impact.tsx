"use client";

import { useEffect, useRef } from "react";
import { PROFILE } from "@/content/profile";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function Impact() {
  const list = useRef<HTMLDListElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = list.current;
    if (!el || reduced) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        const out = entry.target.querySelector<HTMLElement>("[data-count]")!;
        const end = Number(out.dataset.count);
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / 1400);
          out.textContent = String(Math.round(end * (1 - Math.pow(1 - t, 4))));
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.5 });
    el.querySelectorAll(".sw-impact-row").forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <section className="sw-sheet sw-sheet--red sw-impact sw-enter" aria-labelledby="impact-heading">
      <h2 id="impact-heading" className="sw-label" style={{ marginBottom: 24 }}>Numbers, not adjectives · Folium AI</h2>
      <dl ref={list}>
        {PROFILE.highlights.map((item) => (
          <div className="sw-impact-row" key={item.label}>
            <dt>{item.label}</dt>
            <dd className="sw-impact-num"><span data-count={item.value}>{item.value}</span><small>{item.suffix}</small></dd>
            <dd className="detail">{item.detail}<span>{item.company}</span></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
