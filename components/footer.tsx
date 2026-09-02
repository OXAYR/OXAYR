import { ArrowUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";

export function Footer() {
  return <footer className="site-footer"><div className="shell footer-main"><Link href="/" className="wordmark" aria-label="Uzair Maqsood home">uzair<span className="brand-dot">.</span></Link><span>Thoughtful interfaces. Solid engineering.</span><div><a href={SITE_CONFIG.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14} /></a><a href={SITE_CONFIG.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={14} /></a><a href="/resume/muhammad-uzair-resume.pdf" download>Résumé <ArrowUpRight size={14} /></a></div></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} Muhammad Uzair Maqsood</span><span>MADE WITH CARE, IN LAHORE.</span><a href="#main-content">Back to top <ArrowUp size={14} /></a></div></footer>;
}
