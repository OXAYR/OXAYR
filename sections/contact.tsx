"use client";

import { useRef, useEffect, useState } from "react";
import { animate, stagger } from "animejs";
import { SectionWrapper } from "@/components/section-wrapper";
import { SITE_CONFIG } from "@/lib/constants";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import {
  Mail,
  Calendar,
  Terminal,
  ArrowRight,
} from "lucide-react";
import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "@/components/ui/command";

const COMMANDS = [
  {
    label: "send-message",
    description: "Open email client",
    icon: Mail,
    isSvg: false,
    action: () => window.open(`mailto:${SITE_CONFIG.email}`, "_blank"),
  },
  {
    label: "schedule-call",
    description: "Book a conversation",
    icon: Calendar,
    isSvg: false,
    action: () => window.open("https://cal.com", "_blank"),
  },
  {
    label: "open-github",
    description: "View GitHub profile",
    icon: GitHubIcon,
    isSvg: true,
    action: () => window.open(SITE_CONFIG.github, "_blank"),
  },
  {
    label: "open-linkedin",
    description: "Connect on LinkedIn",
    icon: LinkedInIcon,
    isSvg: true,
    action: () => window.open(SITE_CONFIG.linkedin, "_blank"),
  },
];

export function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  // Global Cmd+K handler
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setDialogOpen(true);
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      el.querySelectorAll(".contact-animate, .terminal-card, .cmd-item, .cmdk-hint").forEach((child) => {
        (child as HTMLElement).style.opacity = "1";
        (child as HTMLElement).style.transform = "none";
      });
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          // Terminal card
          const terminal = el.querySelector(".terminal-card");
          if (terminal) {
            animate(terminal, {
              opacity: [0, 1],
              translateY: [30, 0],
              scale: [0.97, 1],
              duration: 700,
              easing: "easeOutCubic",
            });
          }

          // Command items — type in effect
          animate(el.querySelectorAll(".cmd-item"), {
            opacity: [0, 1],
            translateX: [-15, 0],
            duration: 400,
            easing: "easeOutCubic",
            delay: stagger(100, { start: 300 }),
          });

          // Cmd+K hint
          const hint = el.querySelector(".cmdk-hint");
          if (hint) {
            animate(hint, {
              opacity: [0, 1],
              duration: 600,
              easing: "easeOutCubic",
              delay: 800,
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
    <>
      <SectionWrapper
        id="contact"
        label="Connect"
        title="Get in Touch"
        description="Interested in working together? Open the command palette."
      >
        <div ref={ref}>
          <div className="mx-auto max-w-lg">
            {/* Terminal-style command list with scanline effect */}
            <div
              className="terminal-card scanlines relative overflow-hidden rounded-xl border border-white/[0.08] bg-surface shadow-2xl shadow-cyan/[0.03]"
              style={{ opacity: 0 }}
            >
              {/* Terminal header */}
              <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-red-500/60 transition-colors hover:bg-red-500" />
                  <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/60 transition-colors hover:bg-yellow-500" />
                  <div className="h-2.5 w-2.5 rounded-full bg-green-500/60 transition-colors hover:bg-green-500" />
                </div>
                <span className="ml-2 text-xs text-text-secondary/50 font-mono">
                  uzair@portfolio ~ contact
                </span>
                <span className="ml-auto typing-cursor text-xs text-text-secondary/30 font-mono">
                  zsh
                </span>
              </div>

              {/* Commands */}
              <div className="p-4 font-mono">
                {/* Prompt line */}
                <div className="mb-3 flex items-center gap-2 text-xs text-text-secondary/40">
                  <span className="text-cyan/60">~</span>
                  <span>Available commands:</span>
                </div>

                {COMMANDS.map((cmd) => (
                  <button
                    key={cmd.label}
                    onClick={cmd.action}
                    className="cmd-item group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-all duration-200 hover:bg-white/[0.06] hover:translate-x-1"
                    style={{ opacity: 0 }}
                  >
                    <span className="text-cyan/60 transition-colors group-hover:text-cyan">{">"}</span>
                    {cmd.isSvg ? (
                      <cmd.icon width={14} height={14} className="text-text-secondary/50 group-hover:text-cyan transition-colors" />
                    ) : (
                      <cmd.icon size={14} className="text-text-secondary/50 group-hover:text-cyan transition-colors" />
                    )}
                    <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors">
                      {cmd.label}
                    </span>
                    <span className="ml-auto text-xs text-text-secondary/30 hidden sm:inline">
                      {cmd.description}
                    </span>
                    <ArrowRight size={12} className="text-text-secondary/0 group-hover:text-cyan/60 transition-all group-hover:translate-x-0.5" />
                  </button>
                ))}

                {/* Bottom prompt */}
                <div className="mt-3 flex items-center gap-2 text-xs text-text-secondary/30">
                  <span className="text-cyan/40">~</span>
                  <span className="typing-cursor">_</span>
                </div>
              </div>
            </div>

            {/* Cmd+K hint */}
            <div className="cmdk-hint mt-4 text-center" style={{ opacity: 0 }}>
              <button
                onClick={() => setDialogOpen(true)}
                className="inline-flex items-center gap-2 text-xs text-text-secondary/40 transition-colors hover:text-text-secondary"
              >
                <Terminal size={12} />
                Press{" "}
                <kbd className="rounded border border-white/[0.08] bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px]">
                  ⌘K
                </kbd>{" "}
                to open command palette anywhere
              </button>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Global command palette */}
      <CommandDialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <CommandInput placeholder="Type a command..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Actions">
            {COMMANDS.map((cmd) => (
              <CommandItem
                key={cmd.label}
                onSelect={() => {
                  cmd.action();
                  setDialogOpen(false);
                }}
                className="gap-3"
              >
                {cmd.isSvg ? (
                  <cmd.icon width={16} height={16} />
                ) : (
                  <cmd.icon size={16} />
                )}
                <div>
                  <p className="text-sm">{cmd.label}</p>
                  <p className="text-xs text-muted-foreground">{cmd.description}</p>
                </div>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
