import { SITE_CONFIG, SOCIAL_LINKS } from "@/lib/constants";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { Mail } from "lucide-react";

const ICON_MAP = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  mail: Mail,
} as const;

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] py-12">
      {/* Top border glow beam */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(34, 211, 238, 0.3) 30%, rgba(167, 139, 250, 0.4) 50%, rgba(34, 211, 238, 0.3) 70%, transparent 100%)",
          boxShadow:
            "0 0 15px rgba(34, 211, 238, 0.15), 0 0 40px rgba(167, 139, 250, 0.08)",
        }}
      />

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div className="flex flex-col items-center gap-1 md:items-start">
          <span className="font-mono text-sm text-text-secondary">
            {SITE_CONFIG.name}
          </span>
          <span className="text-xs text-shimmer inline-block">
            Built with Next.js, TypeScript & AI
          </span>
        </div>

        <div className="flex items-center gap-3">
          {SOCIAL_LINKS.map(({ label, href, icon }) => {
            const Icon = ICON_MAP[icon];
            return (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-lg p-2.5 text-text-secondary transition-all duration-200 hover:bg-white/[0.06] hover:text-text-primary hover:scale-110 hover:shadow-lg hover:shadow-cyan/5"
                aria-label={label}
              >
                <Icon width={18} height={18} />
              </a>
            );
          })}
        </div>

        <span className="font-mono text-xs text-text-secondary/40">
          © {new Date().getFullYear()}
        </span>
      </div>
    </footer>
  );
}
