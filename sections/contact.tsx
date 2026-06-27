"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "motion/react";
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
  const isInView = useInView(ref, { once: true, margin: "-100px" });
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

  return (
    <>
      <SectionWrapper
        id="contact"
        label="Connect"
        title="Get in Touch"
        description="Interested in working together? Open the command palette."
      >
        <div ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-lg"
          >
            {/* Terminal-style command list */}
            <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-surface">
              {/* Terminal header */}
              <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-white/10" />
                  <div className="h-2.5 w-2.5 rounded-full bg-white/10" />
                  <div className="h-2.5 w-2.5 rounded-full bg-white/10" />
                </div>
                <span className="ml-2 text-xs text-text-secondary/50 font-mono">
                  contact — zsh
                </span>
              </div>

              {/* Commands */}
              <div className="p-4 font-mono">
                {COMMANDS.map((cmd, i) => (
                  <motion.button
                    key={cmd.label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.2 + i * 0.1, duration: 0.4 }}
                    onClick={cmd.action}
                    className="group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-white/[0.04]"
                  >
                    <span className="text-cyan/60">{">"}</span>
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
                    <ArrowRight size={12} className="text-text-secondary/0 group-hover:text-text-secondary/40 transition-all" />
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Cmd+K hint */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8 }}
              className="mt-4 text-center"
            >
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
            </motion.div>
          </motion.div>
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
