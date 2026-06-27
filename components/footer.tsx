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
    <footer className="border-t border-white/[0.06] py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div className="flex flex-col items-center gap-1 md:items-start">
          <span className="font-mono text-sm text-text-secondary">
            {SITE_CONFIG.name}
          </span>
          <span className="text-xs text-text-secondary/60">
            Built with Next.js, TypeScript & AI
          </span>
        </div>

        <div className="flex items-center gap-4">
          {SOCIAL_LINKS.map(({ label, href, icon }) => {
            const Icon = ICON_MAP[icon];
            return (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-white/[0.06] hover:text-text-primary"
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
