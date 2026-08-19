"use client";

import { useRef, useEffect } from "react";
import { animate, stagger } from "animejs";
import { GlowCard } from "@/components/glow-card";
import { AnimatedCounter } from "@/animations/anime-effects";
import type { GitHubProfile, GitHubRepo, LanguageStat } from "@/lib/github";
import { Star, GitFork, ExternalLink, Users, BookOpen, Activity } from "lucide-react";

interface Props {
  profile: GitHubProfile | null;
  topRepos: GitHubRepo[];
  languageStats: LanguageStat[];
  contributions: { date: string; count: number; level: number }[];
  totalStars: number;
  totalRepos: number;
}

export function GitHubDashboardClient({
  profile,
  topRepos,
  languageStats,
  contributions,
  totalStars,
  totalRepos,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  const recentContribs = contributions.slice(-364);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      el.querySelectorAll(".gh-animate").forEach((child) => {
        (child as HTMLElement).style.opacity = "1";
        (child as HTMLElement).style.transform = "none";
      });
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          // Stat cards
          animate(el.querySelectorAll(".gh-stat"), {
            opacity: [0, 1],
            translateY: [20, 0],
            duration: 600,
            easing: "easeOutCubic",
            delay: stagger(80),
          });

          // Heatmap
          const heatmap = el.querySelector(".gh-heatmap");
          if (heatmap) {
            animate(heatmap, {
              opacity: [0, 1],
              translateY: [20, 0],
              duration: 600,
              easing: "easeOutCubic",
              delay: 350,
            });
          }

          // Languages + repos
          animate(el.querySelectorAll(".gh-panel"), {
            opacity: [0, 1],
            translateY: [20, 0],
            duration: 600,
            easing: "easeOutCubic",
            delay: stagger(100, { start: 450 }),
          });

          observer.unobserve(el);
        }
      },
      { rootMargin: "-80px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="space-y-6">
      {/* Stats bar */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: "Repositories", value: totalRepos, icon: BookOpen },
          { label: "Stars Earned", value: totalStars, icon: Star },
          { label: "Followers", value: profile?.followers ?? 0, icon: Users },
          { label: "Contributions", value: recentContribs.reduce((s, c) => s + c.count, 0), icon: Activity },
        ].map((stat) => (
          <div key={stat.label} className="gh-stat gh-animate" style={{ opacity: 0 }}>
            <GlowCard>
              <stat.icon size={16} className="mb-2 text-cyan/70" />
              <AnimatedCounter
                target={stat.value}
                className="block text-2xl font-semibold text-text-primary"
              />
              <div className="text-xs text-text-secondary">{stat.label}</div>
            </GlowCard>
          </div>
        ))}
      </div>

      {/* Contribution heatmap */}
      <div
        className="gh-heatmap gh-animate overflow-hidden rounded-xl border border-white/[0.06] bg-surface p-6"
        style={{ opacity: 0 }}
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-medium text-text-primary">Contribution Activity</h3>
          <span className="text-xs font-mono text-text-secondary/60">Past Year</span>
        </div>
        <div className="overflow-x-auto pb-2">
          <div className="grid grid-cols-[repeat(52,minmax(0,1fr))] gap-1.5 min-w-[700px]">
            {Array.from({ length: 52 }, (_, weekIdx) => (
              <div key={weekIdx} className="flex flex-col gap-1.5">
                {Array.from({ length: 7 }, (_, dayIdx) => {
                  const idx = weekIdx * 7 + dayIdx;
                  const contrib = recentContribs[idx];
                  const level = contrib?.level ?? 0;
                  const colors = [
                    "bg-white/[0.04]",
                    "bg-cyan/20",
                    "bg-cyan/40",
                    "bg-cyan/60",
                    "bg-cyan/80",
                  ];
                  return (
                    <div
                      key={dayIdx}
                      className={`aspect-square w-full max-w-[14px] rounded-[2px] ${colors[level] || colors[0]} transition-all hover:scale-125 hover:z-10`}
                      title={contrib ? `${contrib.date}: ${contrib.count} contributions` : ""}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-3 flex items-center justify-end gap-2 text-[10px] text-text-secondary">
          <span>Less</span>
          {["bg-white/[0.04]", "bg-cyan/20", "bg-cyan/40", "bg-cyan/60", "bg-cyan/80"].map((c, i) => (
            <div key={i} className={`h-[10px] w-[10px] rounded-[2px] ${c}`} />
          ))}
          <span>More</span>
        </div>
      </div>

      {/* Languages + Top repos */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Language breakdown */}
        <div
          className="gh-panel gh-animate rounded-xl border border-white/[0.06] bg-surface p-6"
          style={{ opacity: 0 }}
        >
          <h3 className="mb-4 text-sm font-medium text-text-primary">Languages</h3>
          <div className="mb-4 flex h-3 overflow-hidden rounded-full">
            {languageStats.slice(0, 6).map((lang) => (
              <div
                key={lang.language}
                className="h-full transition-all duration-700"
                style={{
                  width: `${lang.percentage}%`,
                  backgroundColor: lang.color,
                }}
              />
            ))}
          </div>
          <div className="space-y-2">
            {languageStats.slice(0, 6).map((lang) => (
              <div key={lang.language} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: lang.color }}
                  />
                  <span className="text-text-secondary">{lang.language}</span>
                </div>
                <span className="font-mono text-text-secondary/70">{lang.percentage}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top repos */}
        <div
          className="gh-panel gh-animate rounded-xl border border-white/[0.06] bg-surface p-6 lg:col-span-2"
          style={{ opacity: 0 }}
        >
          <h3 className="mb-4 text-sm font-medium text-text-primary">Recent Repositories</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {topRepos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-lg border border-white/[0.04] bg-white/[0.02] p-4 transition-all hover:border-white/[0.1] hover:bg-white/[0.04]"
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium text-text-primary group-hover:text-cyan transition-colors">
                    {repo.name}
                  </span>
                  <ExternalLink size={12} className="text-text-secondary/40 group-hover:text-text-secondary transition-colors" />
                </div>
                {repo.description && (
                  <p className="mb-3 line-clamp-2 text-xs text-text-secondary/70">
                    {repo.description}
                  </p>
                )}
                <div className="mt-auto flex items-center gap-3 text-[11px] text-text-secondary/60">
                  {repo.language && (
                    <span className="flex items-center gap-1">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{
                          backgroundColor:
                            {
                              TypeScript: "#3178c6",
                              JavaScript: "#f1e05a",
                              Python: "#3572A5",
                              Vue: "#41b883",
                              Svelte: "#ff3e00",
                            }[repo.language] || "#8b8b8b",
                        }}
                      />
                      {repo.language}
                    </span>
                  )}
                  {repo.stargazers_count > 0 && (
                    <span className="flex items-center gap-1">
                      <Star size={10} /> {repo.stargazers_count}
                    </span>
                  )}
                  {repo.forks_count > 0 && (
                    <span className="flex items-center gap-1">
                      <GitFork size={10} /> {repo.forks_count}
                    </span>
                  )}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* View full profile */}
      <div className="text-center">
        <a
          href={profile?.html_url || "https://github.com/OXAYR"}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-text-secondary transition-all hover:bg-white/[0.08] hover:text-text-primary"
        >
          View Full GitHub Profile
          <ExternalLink size={14} />
        </a>
      </div>
    </div>
  );
}
