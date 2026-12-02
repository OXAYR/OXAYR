"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

/** Decorative: the same skills stay readable as a list next to it, so this is aria-hidden. */
export function SkillGlobe({ skills }: { skills: string[] }) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const tags = Array.from(el.children) as HTMLElement[];
    // Fibonacci sphere: evenly spread unit vectors, one per tag.
    const points = tags.map((_, i) => {
      const y = 1 - (2 * (i + 0.5)) / tags.length;
      const r = Math.sqrt(1 - y * y);
      const t = i * Math.PI * (3 - Math.sqrt(5));
      return [Math.cos(t) * r, y, Math.sin(t) * r];
    });
    let ax = -0.35, ay = 0.6, vx = 0, vy = reduced ? 0 : 0.0035;
    let dragging = false, lastX = 0, lastY = 0, frame = 0, visible = false;

    const draw = () => {
      const radius = el.clientWidth * 0.4;
      const [sx, cx, sy, cy] = [Math.sin(ax), Math.cos(ax), Math.sin(ay), Math.cos(ay)];
      points.forEach(([x, y, z], i) => {
        const x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
        const y2 = y * cx - z1 * sx, z2 = y * sx + z1 * cx;
        const depth = (z2 + 1) / 2; // 0 = back, 1 = front
        const s = tags[i].style;
        s.transform = `translate(-50%, -50%) translate3d(${x1 * radius}px, ${y2 * radius}px, ${z2 * radius}px) scale(${0.62 + depth * 0.5})`;
        s.opacity = `${0.22 + depth * 0.78}`;
        s.zIndex = `${Math.round(depth * 100)}`;
        s.filter = depth < 0.35 ? `blur(${(0.35 - depth) * 5}px)` : "";
      });
    };
    const tick = () => {
      frame = 0;
      if (!dragging) { ay += vy; ax += vx; vx *= 0.95; vy += ((reduced ? 0 : 0.0035) - vy) * 0.03; }
      draw();
      if (visible && !reduced) frame = requestAnimationFrame(tick);
    };
    const start = () => { if (!frame) frame = requestAnimationFrame(tick); };

    const down = (e: PointerEvent) => { dragging = true; lastX = e.clientX; lastY = e.clientY; el.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      vy = (e.clientX - lastX) * 0.006; vx = -(e.clientY - lastY) * 0.006;
      ay += vy; ax += vx; lastX = e.clientX; lastY = e.clientY;
      if (reduced) draw();
    };
    const up = () => { dragging = false; };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) start(); });

    draw();
    observer.observe(el);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, [reduced]);

  return (
    <div ref={root} className="skill-globe" aria-hidden="true">
      {skills.map((skill) => <span key={skill}>{skill}</span>)}
    </div>
  );
}
