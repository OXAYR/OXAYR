"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export function Contact() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (resetTimer.current) clearTimeout(resetTimer.current); }, []);
  async function copyEmail() {
    try { await navigator.clipboard.writeText(SITE_CONFIG.email); setCopyState("copied"); }
    catch { setCopyState("error"); }
    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopyState("idle"), 4000);
  }
  return <section id="contact" className="contact-section" aria-labelledby="contact-heading"><div className="shell">
    <div className="section-topline"><span className="eyebrow">HAVE SOMETHING GOOD IN MIND?</span><span className="availability"><span /> OPEN TO REMOTE ROLES</span></div>
    <a href={`mailto:${SITE_CONFIG.email}`} className="contact-headline"><h2 id="contact-heading">Let’s build<br />something <span className="serif-word">great.</span></h2><span className="contact-arrow"><ArrowUpRight strokeWidth={1} /></span></a>
    <div className="contact-bottom"><p>A product worth building. A team worth joining.<br />I’d love to hear what you’re working on.</p><div className="contact-email"><a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a><button onClick={copyEmail} aria-label={copyState === "copied" ? "Email copied" : "Copy email address"}>{copyState === "copied" ? <Check size={18} /> : <Copy size={18} />}</button><span className="copy-feedback" role="status">{copyState === "copied" ? "Email copied. Say hello!" : copyState === "error" ? "Please select the email address to copy it." : ""}</span></div></div>
  </div></section>;
}
