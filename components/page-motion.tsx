"use client";

import { useEffect } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function PageMotion() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !Element.prototype.animate) return;
    const animations = new Set<Animation>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        const animation = entry.target.animate(
          [{ opacity: 0.35, transform: "translateY(22px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 750, easing: "cubic-bezier(.2,.7,.2,1)" },
        );
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
      });
    }, { threshold: 0.08 });

    // Never hide content while waiting for JavaScript or an intersection event.
    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, [reduced]);

  return <div className="reading-progress" aria-hidden="true" />;
}
