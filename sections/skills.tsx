"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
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
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState<string | null>(null);

  const activeCategories = activeTab
    ? SKILL_CATEGORIES.filter((c) => c.id === activeTab)
    : SKILL_CATEGORIES;

  return (
    <SectionWrapper
      id="skills"
      label="Tech Stack"
      title="Skills & Architecture"
      description="Interactive node tree and technical ecosystem of frameworks, tools, and platforms."
    >
      <div ref={ref} className="space-y-8">
        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-2"
        >
          <button
            onClick={() => setActiveTab(null)}
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all ${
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
                className="flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all"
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
        </motion.div>

        {/* ========================================================= */}
        {/* DESKTOP VIEW: Interactive Node Tree & Constellation Network */}
        {/* ========================================================= */}
        <div className="hidden md:block">
          <div className="relative mx-auto flex h-[720px] w-full max-w-6xl items-center justify-center overflow-hidden rounded-2xl border border-white/[0.06] bg-surface/50 p-8 backdrop-blur-md">
            {/* Ambient background glow */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.05)_0%,transparent_70%)]" />
            <div className="absolute inset-0 dot-pattern opacity-40" />

            {/* Center Core Node */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative z-20 flex h-24 w-24 flex-col items-center justify-center rounded-full border-2 border-cyan bg-surface shadow-[0_0_35px_rgba(34,211,238,0.35)]"
            >
              <span className="font-mono text-xs font-bold tracking-wider text-cyan uppercase">Uzair</span>
              <span className="text-[10px] text-text-secondary">Core Stack</span>
            </motion.div>

            {/* Render Constellation Branches */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab || "all"}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                {activeCategories.map((category, catIdx) => {
                  const totalCats = activeCategories.length;
                  const isSingleCat = totalCats === 1;

                  // Elliptical coordinates to prevent vertical overflow on 16:9 screens
                  const catAngle = (catIdx * 2 * Math.PI) / totalCats - Math.PI / 2;
                  const rx = 310;
                  const ry = 210;

                  const catX = isSingleCat ? 0 : Math.cos(catAngle) * rx;
                  const catY = isSingleCat ? -180 : Math.sin(catAngle) * ry;

                  const Icon = CATEGORY_ICONS[category.id] || Code2;

                  return (
                    <div key={category.id} className="absolute left-1/2 top-1/2">
                      {/* Connecting Line from Center Core to Category Node */}
                      <svg className="pointer-events-none absolute -left-[600px] -top-[600px] h-[1200px] w-[1200px]">
                        <line
                          x1="600"
                          y1="600"
                          x2={600 + catX}
                          y2={600 + catY}
                          stroke={category.color}
                          strokeWidth="1.5"
                          strokeDasharray="4 4"
                          opacity="0.35"
                        />
                      </svg>

                      {/* Category Header Node */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: catIdx * 0.08, duration: 0.4 }}
                        className="absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border bg-surface px-4 py-2 shadow-lg backdrop-blur-md"
                        style={{
                          left: catX,
                          top: catY,
                          borderColor: category.color,
                          boxShadow: `0 0 20px ${category.color}30`,
                        }}
                      >
                        <Icon size={14} style={{ color: category.color }} />
                        <span className="text-xs font-bold tracking-wide text-text-primary">
                          {category.label}
                        </span>
                      </motion.div>

                      {/* Skill Sub-Nodes branching cleanly off Category Node */}
                      {category.skills.map((skill, skillIdx) => {
                        const numSkills = category.skills.length;
                        let skillX = 0;
                        let skillY = 0;

                        if (isSingleCat) {
                          // Double orbital ring distribution when inspecting single category
                          const ring = skillIdx % 2 === 0 ? 150 : 250;
                          const sAngle = (skillIdx * 2 * Math.PI) / numSkills - Math.PI / 2;
                          skillX = Math.cos(sAngle) * ring;
                          skillY = Math.sin(sAngle) * ring;
                        } else {
                          // Outward fan arc around catAngle
                          const spreadArc = Math.PI * 0.7;
                          const startAngle = catAngle - spreadArc / 2;
                          const sAngle = numSkills > 1
                            ? startAngle + (skillIdx * spreadArc) / (numSkills - 1)
                            : catAngle;
                          
                          const skillDist = 80;
                          skillX = catX + Math.cos(sAngle) * skillDist;
                          skillY = catY + Math.sin(sAngle) * skillDist;
                        }

                        const lineOriginX = isSingleCat ? 0 : catX;
                        const lineOriginY = isSingleCat ? 0 : catY;

                        return (
                          <div key={skill}>
                            {/* Connecting Line from Category to Skill Node */}
                            <svg className="pointer-events-none absolute -left-[600px] -top-[600px] h-[1200px] w-[1200px]">
                              <line
                                x1={600 + lineOriginX}
                                y1={600 + lineOriginY}
                                x2={600 + skillX}
                                y2={600 + skillY}
                                stroke={category.color}
                                strokeWidth="1"
                                opacity="0.2"
                              />
                            </svg>

                            {/* Skill Node Badge */}
                            <motion.div
                              initial={{ opacity: 0, scale: 0 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{
                                delay: catIdx * 0.08 + skillIdx * 0.03 + 0.1,
                                type: "spring",
                                stiffness: 260,
                                damping: 20,
                              }}
                              whileHover={{ scale: 1.15, zIndex: 30 }}
                              className="absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-lg border bg-surface/95 px-3 py-1.5 text-xs font-medium text-text-primary shadow-md backdrop-blur-md transition-colors hover:border-white/40"
                              style={{
                                left: skillX,
                                top: skillY,
                                borderColor: `${category.color}40`,
                              }}
                            >
                              <span
                                className="h-1.5 w-1.5 rounded-full shrink-0"
                                style={{ backgroundColor: category.color }}
                              />
                              <span>{skill}</span>
                            </motion.div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ========================================================= */}
        {/* MOBILE VIEW: Clean Responsive Grid Cards                 */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:hidden">
          <AnimatePresence mode="popLayout">
            {activeCategories.map((category, catIdx) => {
              const Icon = CATEGORY_ICONS[category.id] || Code2;

              return (
                <motion.div
                  key={category.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: catIdx * 0.05 }}
                >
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
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </SectionWrapper>
  );
}
