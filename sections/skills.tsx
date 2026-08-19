"use client";

import { useRef, useState, useEffect } from "react";
import { animate, stagger } from "animejs";
import { SectionWrapper } from "@/components/section-wrapper";
import { SKILL_CATEGORIES } from "@/content/skills";
import { GlowCard } from "@/components/glow-card";
import { Code2, Server, Bot, Cpu, Layers, Palette, Sparkles } from "lucide-react";

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  frontend: Code2,
  backend: Server,
  ai: Bot,
  styling: Palette,
  devops: Cpu,
  architecture: Layers,
};

export function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);
  const [activeTab, setActiveTab] = useState<string | null>(null);

  const activeCategories = activeTab
    ? SKILL_CATEGORIES.filter((c) => c.id === activeTab)
    : SKILL_CATEGORIES;

  // Animate nodes when tab changes or first enters view
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    // Animate desktop skill nodes
    const skillNodes = el.querySelectorAll(".skill-node");
    if (skillNodes.length > 0) {
      animate(skillNodes, {
        opacity: [0, 1],
        scale: [0, 1],
        duration: 400,
        easing: "easeOutCubic",
        delay: stagger(25),
      });
    }

    // Animate category headers
    const catHeaders = el.querySelectorAll(".cat-header");
    if (catHeaders.length > 0) {
      animate(catHeaders, {
        opacity: [0, 1],
        scale: [0, 1],
        duration: 400,
        easing: "easeOutCubic",
        delay: stagger(60),
      });
    }

    // Animate mobile cards
    const mobileCards = el.querySelectorAll(".mobile-skill-card");
    if (mobileCards.length > 0) {
      animate(mobileCards, {
        opacity: [0, 1],
        scale: [0.95, 1],
        duration: 400,
        easing: "easeOutCubic",
        delay: stagger(50),
      });
    }
  }, [activeTab]);

  // Initial viewport animation + floating
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      el.querySelectorAll(".skill-node, .cat-header, .mobile-skill-card").forEach((child) => {
        (child as HTMLElement).style.opacity = "1";
        (child as HTMLElement).style.transform = "none";
      });
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          // Core node
          const coreNode = el.querySelector(".core-node");
          if (coreNode) {
            animate(coreNode, {
              opacity: [0, 1],
              scale: [0, 1],
              duration: 500,
              easing: "easeOutCubic",
            });
          }

          // Start floating animation on all skill nodes after entrance
          setTimeout(() => {
            const nodes = el.querySelectorAll(".skill-node");
            nodes.forEach((node, i) => {
              const duration = 3000 + Math.random() * 2000;
              const amplitude = 3 + Math.random() * 5;
              animate(node, {
                translateY: [
                  { value: -amplitude, duration: duration / 2 },
                  { value: amplitude, duration: duration / 2 },
                ],
                easing: "easeInOutSine",
                loop: true,
                delay: i * 100,
              });
            });
          }, 1200);

          observer.unobserve(el);
        }
      },
      { rootMargin: "-80px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <SectionWrapper
      id="skills"
      label="Tech Stack"
      title="Skills & Architecture"
      description="Interactive node tree and technical ecosystem of frameworks, tools, and platforms."
    >
      <div ref={ref} className="space-y-8">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            onClick={() => setActiveTab(null)}
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 ${
              activeTab === null
                ? "border border-cyan/40 bg-cyan/10 text-cyan shadow-lg shadow-cyan/10"
                : "border border-white/[0.08] bg-white/[0.04] text-text-secondary hover:border-white/[0.15] hover:text-text-primary"
            }`}
          >
            <Sparkles size={14} />
            All Categories
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            const isSelected = activeTab === category.id;

            return (
              <button
                key={category.id}
                onClick={() => setActiveTab(isSelected ? null : category.id)}
                className="flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 hover:scale-[1.03]"
                style={{
                  backgroundColor: isSelected ? `${category.color}20` : "rgba(255, 255, 255, 0.04)",
                  borderColor: isSelected ? category.color : "rgba(255, 255, 255, 0.08)",
                  borderWidth: "1px",
                  color: isSelected ? category.color : "#a1a1aa",
                  boxShadow: isSelected ? `0 0 16px ${category.color}25` : "none",
                }}
              >
                <Icon size={13} style={{ color: isSelected ? category.color : undefined }} />
                <span>{category.label}</span>
                <span
                  className="rounded-full px-1.5 py-0.2 text-[10px] opacity-70"
                  style={{ backgroundColor: isSelected ? `${category.color}30` : "rgba(255, 255, 255, 0.08)" }}
                >
                  {category.skills.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* DESKTOP VIEW: Node Tree */}
        <div className="hidden md:block">
          <div className="relative mx-auto flex h-[720px] w-full max-w-6xl items-center justify-center overflow-hidden rounded-2xl border border-white/[0.06] bg-surface/50 p-8 backdrop-blur-md">
            {/* Ambient background */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.05)_0%,transparent_70%)]" />
            <div className="absolute inset-0 dot-pattern opacity-40" />

            {/* Pulsing connection rings */}
            <svg className="pointer-events-none absolute inset-0 h-full w-full" style={{ opacity: 0.15 }}>
              <circle cx="50%" cy="50%" r="200" fill="none" stroke="#22d3ee" strokeWidth="0.5" strokeDasharray="4 6" opacity="0.4">
                <animateTransform attributeName="transform" type="rotate" from="0 50% 50%" to="360 50% 50%" dur="60s" repeatCount="indefinite" />
              </circle>
              <circle cx="50%" cy="50%" r="300" fill="none" stroke="#a78bfa" strokeWidth="0.5" strokeDasharray="4 8" opacity="0.3">
                <animateTransform attributeName="transform" type="rotate" from="360 50% 50%" to="0 50% 50%" dur="90s" repeatCount="indefinite" />
              </circle>
            </svg>

            {/* Center Core Node */}
            <div className="core-node relative z-20 flex h-24 w-24 flex-col items-center justify-center rounded-full border-2 border-cyan bg-surface shadow-[0_0_35px_rgba(34,211,238,0.35)]" style={{ opacity: 0 }}>
              <span className="font-mono text-xs font-bold tracking-wider text-cyan uppercase">Uzair</span>
              <span className="text-[10px] text-text-secondary">Core Stack</span>
            </div>

            {/* Constellation Branches */}
            <div key={activeTab || "all"} className="absolute inset-0 flex items-center justify-center">
              {activeCategories.map((category, catIdx) => {
                const totalCats = activeCategories.length;
                const isSingleCat = totalCats === 1;

                const catAngle = (catIdx * 2 * Math.PI) / totalCats - Math.PI / 2;
                const rx = 310;
                const ry = 210;

                const catX = Number((isSingleCat ? 0 : Math.cos(catAngle) * rx).toFixed(2));
                const catY = Number((isSingleCat ? -180 : Math.sin(catAngle) * ry).toFixed(2));

                const Icon = CATEGORY_ICONS[category.id] || Code2;

                return (
                  <div key={category.id} className="absolute left-1/2 top-1/2">
                    {/* Line from center to category */}
                    <svg className="pointer-events-none absolute -left-[600px] -top-[600px] h-[1200px] w-[1200px]">
                      <line
                        x1="600" y1="600"
                        x2={600 + catX} y2={600 + catY}
                        stroke={category.color}
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                        opacity="0.35"
                      />
                    </svg>

                    {/* Category Header */}
                    <div
                      className="cat-header absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border bg-surface px-4 py-2 shadow-lg backdrop-blur-md transition-all duration-200 hover:scale-105"
                      style={{
                        left: catX,
                        top: catY,
                        borderColor: category.color,
                        boxShadow: `0 0 20px ${category.color}30`,
                        opacity: 0,
                      }}
                    >
                      <Icon size={14} style={{ color: category.color }} />
                      <span className="text-xs font-bold tracking-wide text-text-primary">
                        {category.label}
                      </span>
                    </div>

                    {/* Skill Sub-Nodes */}
                    {category.skills.map((skill, skillIdx) => {
                      const numSkills = category.skills.length;
                      let skillX = 0;
                      let skillY = 0;

                      if (isSingleCat) {
                        const ring = skillIdx % 2 === 0 ? 150 : 250;
                        const sAngle = (skillIdx * 2 * Math.PI) / numSkills - Math.PI / 2;
                        skillX = Number((Math.cos(sAngle) * ring).toFixed(2));
                        skillY = Number((Math.sin(sAngle) * ring).toFixed(2));
                      } else {
                        const spreadArc = Math.PI * 0.7;
                        const startAngle = catAngle - spreadArc / 2;
                        const sAngle = numSkills > 1
                          ? startAngle + (skillIdx * spreadArc) / (numSkills - 1)
                          : catAngle;
                        const skillDist = 80;
                        skillX = Number((catX + Math.cos(sAngle) * skillDist).toFixed(2));
                        skillY = Number((catY + Math.sin(sAngle) * skillDist).toFixed(2));
                      }

                      const lineOriginX = isSingleCat ? 0 : catX;
                      const lineOriginY = isSingleCat ? 0 : catY;

                      return (
                        <div key={skill}>
                          <svg className="pointer-events-none absolute -left-[600px] -top-[600px] h-[1200px] w-[1200px]">
                            <line
                              x1={600 + lineOriginX} y1={600 + lineOriginY}
                              x2={600 + skillX} y2={600 + skillY}
                              stroke={category.color}
                              strokeWidth="1"
                              opacity="0.2"
                            />
                          </svg>

                          <div
                            className="skill-node absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-lg border bg-surface/95 px-3 py-1.5 text-xs font-medium text-text-primary shadow-md backdrop-blur-md transition-all duration-200 hover:border-white/40 hover:shadow-lg hover:scale-[1.08]"
                            style={{
                              left: skillX,
                              top: skillY,
                              borderColor: `${category.color}40`,
                              opacity: 0,
                            }}
                          >
                            <span
                              className="h-1.5 w-1.5 rounded-full shrink-0"
                              style={{ backgroundColor: category.color }}
                            />
                            <span>{skill}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* MOBILE VIEW: Grid Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:hidden">
          {activeCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;

            return (
              <div key={category.id} className="mobile-skill-card" style={{ opacity: 0 }}>
                <GlowCard className="h-full p-5" glowColor={`${category.color}15`}>
                  <div className="mb-4 flex items-center justify-between border-b border-white/[0.06] pb-3">
                    <div className="flex items-center gap-2.5">
                      <Icon size={16} style={{ color: category.color }} />
                      <h3 className="text-sm font-semibold text-text-primary">
                        {category.label}
                      </h3>
                    </div>
                    <span className="text-[10px] text-text-secondary/60">
                      {category.skills.length} skills
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="flex items-center gap-1.5 rounded-md border border-white/[0.06] bg-white/[0.03] px-2.5 py-1 text-xs text-text-primary"
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: category.color }}
                        />
                        {skill}
                      </span>
                    ))}
                  </div>
                </GlowCard>
              </div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
