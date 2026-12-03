"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

/** Kinetic headings + the cursor follower. Content is visible until this runs, so nothing hides without JS. */
export function PageMotion() {
  const reduced = useReducedMotion();
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;
    document.documentElement.classList.add("sw-js");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.2 });
    document.querySelectorAll("[data-kinetic]").forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("sw-js");
    };
  }, [reduced]);

  // Inertia scrolling; scrollable panels opt out with data-lenis-prevent.
  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ autoRaf: true, anchors: { offset: -72 }, lerp: 0.09 });
    return () => lenis.destroy();
  }, [reduced]);

  useEffect(() => {
    const dot = cursor.current;
    if (!dot || reduced || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let x = -100, y = -100, cx = -100, cy = -100, frame = 0;
    const loop = () => {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      dot.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      frame = Math.abs(x - cx) + Math.abs(y - cy) > 0.3 ? requestAnimationFrame(loop) : 0;
    };
    const move = (event: PointerEvent) => {
      x = event.clientX; y = event.clientY;
      const target = event.target as Element;
      dot.classList.toggle("is-view", !!target.closest(".sw-poster"));
      dot.classList.toggle("is-link", !target.closest(".sw-poster") && !!target.closest("a, button, summary"));
      if (!frame) frame = requestAnimationFrame(loop);
    };
    const leave = () => { x = -100; y = -100; if (!frame) frame = requestAnimationFrame(loop); };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return <div ref={cursor} className="sw-cursor" aria-hidden="true"><span>VIEW</span></div>;
}
