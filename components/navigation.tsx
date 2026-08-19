"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "@/lib/constants";
import { Menu, X } from "lucide-react";

export function Navigation() {
  const [activeSection, setActiveSection] = useState("work");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);

  // Update navbar styling on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smoothly position active pill indicator
  const updatePill = useCallback(() => {
    if (!pillRef.current || !containerRef.current) return;

    const activeBtn = containerRef.current.querySelector<HTMLButtonElement>(
      `[data-section="${activeSection}"]`
    );

    if (!activeBtn) {
      pillRef.current.style.opacity = "0";
      return;
    }

    const containerRect = containerRef.current.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();

    pillRef.current.style.opacity = "1";
    pillRef.current.style.left = `${btnRect.left - containerRect.left}px`;
    pillRef.current.style.width = `${btnRect.width}px`;
  }, [activeSection]);

  useEffect(() => {
    updatePill();
    window.addEventListener("resize", updatePill);
    return () => window.removeEventListener("resize", updatePill);
  }, [updatePill]);

  // Section observer to update active section on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -40% 0px" }
    );

    NAV_ITEMS.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setIsMobileOpen(false);
    }
  };

  return (
    <>
      <nav
        className={cn(
          "fixed top-5 left-1/2 z-50 -translate-x-1/2 transition-all duration-300",
          "rounded-full border border-white/[0.1] bg-[#09090B]/85 px-2 py-1.5 shadow-2xl shadow-black/60 backdrop-blur-xl",
          isScrolled ? "border-white/[0.15] bg-[#09090B]/95 shadow-cyan/5" : ""
        )}
      >
        {/* Desktop items */}
        <div ref={containerRef} className="relative hidden items-center gap-1 md:flex">
          {/* Active pill background */}
          <div
            ref={pillRef}
            className="absolute top-0 bottom-0 rounded-full border border-white/10 bg-white/[0.12] transition-all duration-300 ease-out"
            style={{
              opacity: 0,
              boxShadow: "0 0 16px rgba(34, 211, 238, 0.12)",
            }}
          />

          {NAV_ITEMS.map(({ label, href }) => {
            const sectionId = href.slice(1);
            const isActive = activeSection === sectionId;

            return (
              <button
                key={href}
                data-section={sectionId}
                onClick={() => scrollTo(href)}
                className={cn(
                  "relative z-10 rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200",
                  isActive
                    ? "text-text-primary font-semibold"
                    : "text-text-secondary hover:text-text-primary"
                )}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-text-primary md:hidden"
        >
          {isMobileOpen ? <X size={18} /> : <Menu size={18} />}
          <span>Menu</span>
        </button>
      </nav>

      {/* Mobile menu */}
      {isMobileOpen && (
        <div className="fixed inset-x-4 top-20 z-40 rounded-2xl border border-white/[0.12] bg-[#09090B]/95 p-4 shadow-2xl backdrop-blur-2xl md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map(({ label, href }) => {
              const sectionId = href.slice(1);
              const isActive = activeSection === sectionId;

              return (
                <button
                  key={href}
                  onClick={() => scrollTo(href)}
                  className={cn(
                    "rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors",
                    isActive
                      ? "bg-white/[0.12] text-text-primary font-semibold"
                      : "text-text-secondary hover:text-text-primary hover:bg-white/[0.05]"
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
