"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";

/** Progressive enhancement: children remain regular links and readable without JS. */
export function DepthSurface({ children, className = "" }: { children: ReactNode; className?: string }) {
  const surface = useRef<HTMLDivElement>(null);
  const frame = useRef<number | null>(null);
  const enabled = useRef(false);

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const update = () => {
      enabled.current = media.matches;
      if (!media.matches) surface.current?.removeAttribute("style");
    };
    update();
    media.addEventListener("change", update);
    return () => {
      media.removeEventListener("change", update);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, []);

  function move(event: PointerEvent<HTMLDivElement>) {
    if (!enabled.current || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
    const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      frame.current = null;
      const style = surface.current?.style;
      style?.setProperty("--depth-x", `${(0.5 - y) * 5}deg`);
      style?.setProperty("--depth-y", `${(x - 0.5) * 5}deg`);
      style?.setProperty("--light-x", `${x * 100}%`);
      style?.setProperty("--light-y", `${y * 100}%`);
    });
  }

  function reset() {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    surface.current?.removeAttribute("style");
  }

  return (
    <div ref={surface} className={`depth-surface ${className}`} onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset}>
      {children}
    </div>
  );
}
