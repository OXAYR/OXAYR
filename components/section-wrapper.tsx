"use client";

import { useRef, useEffect } from "react";
import { animate, stagger } from "animejs";
import { cn } from "@/lib/utils";
import { ScrambleText } from "@/animations/anime-effects";

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  label?: string;
  title?: string;
  description?: string;
}

export function SectionWrapper({
  children,
  className,
  id,
  label,
  title,
  description,
}: SectionWrapperProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      el.querySelectorAll(".anime-hidden-up, .anime-hidden-up-3d, [data-anime-header]").forEach(
        (child) => {
          (child as HTMLElement).style.opacity = "1";
          (child as HTMLElement).style.transform = "none";
        }
      );
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          // Animate title and description
          const headerEls = el.querySelectorAll("[data-anime-header]");
          if (headerEls.length > 0) {
            animate(headerEls, {
              opacity: [0, 1],
              translateY: [30, 0],
              duration: 700,
              easing: "easeOutCubic",
              delay: stagger(100),
            });
          }

          // Animate the content block with subtle 3D rotation
          const contentEl = el.querySelector("[data-anime-content]");
          if (contentEl) {
            animate(contentEl, {
              opacity: [0, 1],
              translateY: [40, 0],
              rotateX: [3, 0],
              duration: 800,
              easing: "easeOutCubic",
              delay: 250,
            });
          }

          observer.unobserve(el);
        }
      },
      { rootMargin: "-80px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={cn("relative py-24 md:py-32", className)}
    >
      <div className="perspective-container mx-auto max-w-6xl px-6">
        {(label || title) && (
          <div className="mb-16">
            {label && (
              <ScrambleText
                text={label}
                tag="span"
                className="mb-3 inline-block font-mono text-sm tracking-wider text-cyan uppercase"
              />
            )}
            {title && (
              <h2
                data-anime-header
                className="text-3xl font-semibold tracking-tight text-text-primary md:text-4xl lg:text-5xl"
                style={{ opacity: 0 }}
              >
                {title}
              </h2>
            )}
            {description && (
              <p
                data-anime-header
                className="mt-4 max-w-2xl text-lg text-text-secondary"
                style={{ opacity: 0 }}
              >
                {description}
              </p>
            )}
          </div>
        )}
        <div
          data-anime-content
          className="anime-hidden-up-3d"
          style={{ transformOrigin: "top center" }}
        >
          {children}
        </div>
      </div>
    </section>
  );
}
