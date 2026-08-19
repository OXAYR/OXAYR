"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { animate, stagger } from "animejs";

/**
 * Orbital rings visualization — concentric SVG rings with colored arcs,
 * tick marks, and a dot grid core. All animated with anime.js.
 * Inspired by the anime.js homepage aesthetic.
 */
export function OrbitalRings() {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);

  // Mouse tracking for subtle parallax tilt
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener("mousemove", handler, { passive: true });
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  // Scroll tracking — maps scroll position to 0→1 progress
  useEffect(() => {
    const onScroll = () => {
      const vh = window.innerHeight;
      // Progress 0→1 over the first viewport height of scroll
      const progress = Math.min(window.scrollY / vh, 1);
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      // Show everything static
      svg.querySelectorAll("[data-animate]").forEach((el) => {
        (el as SVGElement).style.opacity = "1";
      });
      return;
    }

    // === ENTRANCE ANIMATIONS ===

    // 1. Core dot grid — stagger from center
    animate(svg.querySelectorAll(".core-dot"), {
      opacity: [0, 1],
      scale: [0, 1],
      duration: 600,
      easing: "easeOutCubic",
      delay: stagger(15, { from: "center" }),
    });

    // 2. Inner ring ticks — stagger around
    animate(svg.querySelectorAll(".tick-inner"), {
      opacity: [0, 0.6],
      scaleY: [0, 1],
      duration: 400,
      easing: "easeOutCubic",
      delay: stagger(8, { from: 0 }),
    });

    // 3. Ring arcs — draw in via strokeDashoffset
    animate(svg.querySelectorAll(".ring-arc"), {
      strokeDashoffset: [800, 0],
      opacity: [0, 1],
      duration: 2000,
      easing: "easeInOutQuad",
      delay: stagger(200),
    });

    // 4. Outer ticks
    animate(svg.querySelectorAll(".tick-outer"), {
      opacity: [0, 0.4],
      scaleY: [0, 1],
      duration: 300,
      easing: "easeOutCubic",
      delay: stagger(5, { from: 0 }),
    });

    // 5. Orbital dots
    animate(svg.querySelectorAll(".orbital-dot"), {
      opacity: [0, 1],
      scale: [0, 1],
      duration: 500,
      easing: "easeOutBack",
      delay: stagger(80, { start: 800 }),
    });

    // === CONTINUOUS ROTATIONS ===

    // Rings rotate at different speeds
    const ring1 = svg.querySelector(".ring-group-1");
    if (ring1) {
      animate(ring1, {
        rotate: [0, 360],
        duration: 60000,
        easing: "linear",
        loop: true,
      });
    }

    const ring2 = svg.querySelector(".ring-group-2");
    if (ring2) {
      animate(ring2, {
        rotate: [0, -360],
        duration: 80000,
        easing: "linear",
        loop: true,
      });
    }

    const ring3 = svg.querySelector(".ring-group-3");
    if (ring3) {
      animate(ring3, {
        rotate: [0, 360],
        duration: 120000,
        easing: "linear",
        loop: true,
      });
    }

    // Outer tick ring slow rotation
    const tickOuterRing = svg.querySelector(".tick-ring-outer");
    if (tickOuterRing) {
      animate(tickOuterRing, {
        rotate: [0, -360],
        duration: 90000,
        easing: "linear",
        loop: true,
      });
    }

    // Core dot grid gentle pulse
    animate(svg.querySelectorAll(".core-dot"), {
      opacity: [
        { value: 0.3, duration: 2000 },
        { value: 0.8, duration: 2000 },
      ],
      delay: stagger(100, { from: "center" }),
      loop: true,
    });

    // Orbital dots pulse
    animate(svg.querySelectorAll(".orbital-dot"), {
      scale: [
        { value: 0.6, duration: 1500 },
        { value: 1.2, duration: 1500 },
      ],
      easing: "easeInOutSine",
      delay: stagger(200),
      loop: true,
    });
  }, []);

  // Generate arc path (partial circle)
  const arc = (
    cx: number,
    cy: number,
    r: number,
    startAngle: number,
    endAngle: number
  ) => {
    const start = {
      x: cx + r * Math.cos((startAngle * Math.PI) / 180),
      y: cy + r * Math.sin((startAngle * Math.PI) / 180),
    };
    const end = {
      x: cx + r * Math.cos((endAngle * Math.PI) / 180),
      y: cy + r * Math.sin((endAngle * Math.PI) / 180),
    };
    const largeArc = endAngle - startAngle > 180 ? 1 : 0;
    return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y}`;
  };

  const cx = 400;
  const cy = 400;

  // Colored arc segments
  const arcs = [
    { r: 240, start: -30, end: 60, color: "#22d3ee", width: 3 },    // cyan
    { r: 240, start: 120, end: 200, color: "#a78bfa", width: 3 },   // purple
    { r: 240, start: 250, end: 310, color: "#34d399", width: 3 },   // emerald
    { r: 200, start: 10, end: 80, color: "#f472b6", width: 2 },     // pink
    { r: 200, start: 150, end: 240, color: "#22d3ee", width: 2 },   // cyan
    { r: 200, start: 280, end: 340, color: "#fbbf24", width: 2 },   // amber
    { r: 280, start: 0, end: 90, color: "#22d3ee", width: 2 },      // cyan outer
    { r: 280, start: 140, end: 220, color: "#a78bfa", width: 2 },   // purple outer
    { r: 280, start: 260, end: 350, color: "#34d399", width: 2 },   // emerald outer
  ];

  // Core dot grid (7x7)
  const gridSize = 7;
  const dotSpacing = 18;
  const gridOffset = ((gridSize - 1) * dotSpacing) / 2;

  // Tick marks for inner ring
  const innerTicks = 60;
  const innerTickRadius = 160;

  // Tick marks for outer ring
  const outerTicks = 90;
  const outerTickRadius = 310;

  // Orbital accent dots
  const orbitalDots = [
    { r: 170, angle: 45 },
    { r: 170, angle: 135 },
    { r: 170, angle: 225 },
    { r: 170, angle: 315 },
    { r: 260, angle: 30 },
    { r: 260, angle: 100 },
    { r: 260, angle: 180 },
    { r: 260, angle: 270 },
  ];

  // Scroll drives the 3D tilt — flat at top, tilted 60° when scrolled
  const scrollTiltX = scrollProgress * 60;
  const scrollScale = 1 - scrollProgress * 0.3;
  const scrollTranslateY = scrollProgress * -120;

  // Mouse adds subtle offset on top of scroll
  const mouseTiltX = mouse.y * -4 * (1 - scrollProgress);
  const mouseTiltY = mouse.x * 4 * (1 - scrollProgress);

  const totalTiltX = scrollTiltX + mouseTiltX;
  const totalTiltY = mouseTiltY;

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
      style={{
        perspective: "1200px",
      }}
    >
      <div
        style={{
          transform: `rotateX(${totalTiltX}deg) rotateY(${totalTiltY}deg) scale(${scrollScale}) translateY(${scrollTranslateY}px)`,
          transition: "transform 0.15s ease-out",
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
      >
        <svg
          ref={svgRef}
          viewBox="0 0 800 800"
          className="h-[600px] w-[600px] md:h-[700px] md:w-[700px] lg:h-[800px] lg:w-[800px]"
          style={{
            opacity: 0.7,
            filter: "drop-shadow(0 0 40px rgba(34, 211, 238, 0.1))",
          }}
        >
          {/* Background subtle circles */}
          <circle
            cx={cx}
            cy={cy}
            r={320}
            fill="none"
            stroke="rgba(255,255,255,0.03)"
            strokeWidth="1"
          />
          <circle
            cx={cx}
            cy={cy}
            r={240}
            fill="none"
            stroke="rgba(255,255,255,0.04)"
            strokeWidth="0.5"
          />
          <circle
            cx={cx}
            cy={cy}
            r={160}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="0.5"
          />

          {/* Inner tick marks */}
          <g
            className="tick-ring-inner"
            style={{ transformOrigin: `${cx}px ${cy}px` }}
          >
            {Array.from({ length: innerTicks }).map((_, i) => {
              const angle = (i * 360) / innerTicks;
              const rad = (angle * Math.PI) / 180;
              const x1 = cx + (innerTickRadius - 6) * Math.cos(rad);
              const y1 = cy + (innerTickRadius - 6) * Math.sin(rad);
              const x2 = cx + (innerTickRadius + 2) * Math.cos(rad);
              const y2 = cy + (innerTickRadius + 2) * Math.sin(rad);
              return (
                <line
                  key={`ti-${i}`}
                  className="tick-inner"
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={i % 5 === 0 ? "#22d3ee" : "rgba(255,255,255,0.2)"}
                  strokeWidth={i % 5 === 0 ? 1.5 : 0.5}
                  style={{
                    opacity: 0,
                    transformOrigin: `${(x1 + x2) / 2}px ${(y1 + y2) / 2}px`,
                  }}
                />
              );
            })}
          </g>

          {/* Ring arc group 1 (innermost colored arcs) */}
          <g
            className="ring-group-1"
            style={{ transformOrigin: `${cx}px ${cy}px` }}
          >
            {arcs.slice(3, 6).map((a, i) => (
              <path
                key={`arc1-${i}`}
                className="ring-arc"
                d={arc(cx, cy, a.r, a.start, a.end)}
                fill="none"
                stroke={a.color}
                strokeWidth={a.width}
                strokeLinecap="round"
                strokeDasharray="800"
                strokeDashoffset="800"
                style={{ opacity: 0 }}
              />
            ))}
          </g>

          {/* Ring arc group 2 (middle colored arcs) */}
          <g
            className="ring-group-2"
            style={{ transformOrigin: `${cx}px ${cy}px` }}
          >
            {arcs.slice(0, 3).map((a, i) => (
              <path
                key={`arc2-${i}`}
                className="ring-arc"
                d={arc(cx, cy, a.r, a.start, a.end)}
                fill="none"
                stroke={a.color}
                strokeWidth={a.width}
                strokeLinecap="round"
                strokeDasharray="800"
                strokeDashoffset="800"
                style={{ opacity: 0 }}
              />
            ))}
          </g>

          {/* Ring arc group 3 (outermost colored arcs) */}
          <g
            className="ring-group-3"
            style={{ transformOrigin: `${cx}px ${cy}px` }}
          >
            {arcs.slice(6, 9).map((a, i) => (
              <path
                key={`arc3-${i}`}
                className="ring-arc"
                d={arc(cx, cy, a.r, a.start, a.end)}
                fill="none"
                stroke={a.color}
                strokeWidth={a.width}
                strokeLinecap="round"
                strokeDasharray="800"
                strokeDashoffset="800"
                style={{ opacity: 0 }}
              />
            ))}
          </g>

          {/* Outer tick marks */}
          <g
            className="tick-ring-outer"
            style={{ transformOrigin: `${cx}px ${cy}px` }}
          >
            {Array.from({ length: outerTicks }).map((_, i) => {
              const angle = (i * 360) / outerTicks;
              const rad = (angle * Math.PI) / 180;
              const len = i % 3 === 0 ? 8 : 4;
              const x1 = cx + outerTickRadius * Math.cos(rad);
              const y1 = cy + outerTickRadius * Math.sin(rad);
              const x2 = cx + (outerTickRadius + len) * Math.cos(rad);
              const y2 = cy + (outerTickRadius + len) * Math.sin(rad);
              return (
                <line
                  key={`to-${i}`}
                  className="tick-outer"
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={
                    i % 9 === 0
                      ? "#a78bfa"
                      : i % 6 === 0
                        ? "#22d3ee"
                        : "rgba(255,255,255,0.15)"
                  }
                  strokeWidth={i % 9 === 0 ? 1.5 : 0.5}
                  style={{
                    opacity: 0,
                    transformOrigin: `${(x1 + x2) / 2}px ${(y1 + y2) / 2}px`,
                  }}
                />
              );
            })}
          </g>

          {/* Orbital accent dots */}
          {orbitalDots.map((dot, i) => {
            const rad = (dot.angle * Math.PI) / 180;
            const x = cx + dot.r * Math.cos(rad);
            const y = cy + dot.r * Math.sin(rad);
            return (
              <circle
                key={`od-${i}`}
                className="orbital-dot"
                cx={x}
                cy={y}
                r={3}
                fill={i % 2 === 0 ? "#22d3ee" : "#a78bfa"}
                style={{
                  opacity: 0,
                  transformOrigin: `${x}px ${y}px`,
                }}
              />
            );
          })}

          {/* Core dot grid */}
          {Array.from({ length: gridSize }).map((_, row) =>
            Array.from({ length: gridSize }).map((_, col) => {
              const x = cx - gridOffset + col * dotSpacing;
              const y = cy - gridOffset + row * dotSpacing;
              const distFromCenter = Math.sqrt(
                (col - 3) ** 2 + (row - 3) ** 2
              );
              // Skip corners for circular feel
              if (distFromCenter > 3.5) return null;
              return (
                <circle
                  key={`cd-${row}-${col}`}
                  className="core-dot"
                  cx={x}
                  cy={y}
                  r={2.5 - distFromCenter * 0.3}
                  fill="#22d3ee"
                  style={{
                    opacity: 0,
                    transformOrigin: `${x}px ${y}px`,
                  }}
                />
              );
            })
          )}
        </svg>
      </div>
    </div>
  );
}
