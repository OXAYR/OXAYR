"use client";

import { useRef, useEffect, useCallback } from "react";
import { animate, stagger, utils } from "animejs";

/**
 * Anime.js-style interactive dot grid that responds to mouse hover.
 * Inspired by the anime.js homepage demo — dots scale and change color
 * as the cursor moves over them, creating a wave/ripple effect.
 */
export function AnimeGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<HTMLDivElement[]>([]);
  const columns = useRef(0);
  const rows = useRef(0);

  const handleDotClick = useCallback((index: number) => {
    if (!gridRef.current) return;

    const col = index % columns.current;
    const row = Math.floor(index / columns.current);

    animate(dotsRef.current, {
      scale: [
        { value: 0.1, duration: 500, easing: "easeOutSine" },
        { value: 1, duration: 800, easing: "easeInOutQuad" },
      ],
      delay: stagger(50, {
        grid: [columns.current, rows.current],
        from: index,
      }),
    });

    animate(dotsRef.current, {
      backgroundColor: [
        { value: "#22d3ee", duration: 300 },
        { value: "rgba(255, 255, 255, 0.15)", duration: 800 },
      ],
      delay: stagger(50, {
        grid: [columns.current, rows.current],
        from: index,
      }),
    });
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const grid = gridRef.current;
    if (!container || !grid) return;

    const dotSize = 4;
    const gap = 28;
    const step = dotSize + gap;

    const buildGrid = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;

      columns.current = Math.floor(w / step);
      rows.current = Math.floor(h / step);
      const total = columns.current * rows.current;

      // Clear
      grid.innerHTML = "";
      dotsRef.current = [];

      grid.style.width = `${columns.current * step}px`;
      grid.style.height = `${rows.current * step}px`;

      for (let i = 0; i < total; i++) {
        const dot = document.createElement("div");
        dot.style.cssText = `
          position: absolute;
          width: ${dotSize}px;
          height: ${dotSize}px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.15);
          left: ${(i % columns.current) * step + step / 2}px;
          top: ${Math.floor(i / columns.current) * step + step / 2}px;
          cursor: pointer;
          transition: background-color 0.2s;
        `;
        dot.addEventListener("mouseenter", () => handleDotClick(i));
        grid.appendChild(dot);
        dotsRef.current.push(dot);
      }

      // Initial stagger animation
      animate(dotsRef.current, {
        scale: [0, 1],
        opacity: [0, 1],
        duration: 600,
        easing: "easeOutCubic",
        delay: stagger(15, {
          grid: [columns.current, rows.current],
          from: "center",
        }),
      });
    };

    buildGrid();

    const ro = new ResizeObserver(() => buildGrid());
    ro.observe(container);

    return () => ro.disconnect();
  }, [handleDotClick]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
      style={{
        maskImage:
          "radial-gradient(ellipse 70% 60% at 50% 50%, black 20%, transparent 70%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 70% 60% at 50% 50%, black 20%, transparent 70%)",
      }}
    >
      <div ref={gridRef} className="relative" />
    </div>
  );
}
