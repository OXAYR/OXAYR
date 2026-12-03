import { ArrowUp } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="sw-footer">
      <span>© {new Date().getFullYear()} Muhammad Uzair Maqsood · Full-stack engineer in Lahore · No templates were harmed</span>
      <nav aria-label="Elsewhere">
        <a href={SITE_CONFIG.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={SITE_CONFIG.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="/resume/muhammad-uzair-resume.pdf" download>Résumé</a>
        <a href="#main-content">Back to top <ArrowUp size={14} style={{ display: "inline", verticalAlign: "-2px" }} /></a>
      </nav>
    </footer>
  );
}
