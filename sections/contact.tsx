"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { Kinetic } from "@/components/kinetic";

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

  return (
    <section id="contact" className="sw-sheet sw-sheet--ink sw-contact" aria-labelledby="contact-heading">
      <div className="sw-moon" aria-hidden="true" />
      <div className="sw-contact-top sw-label"><span>Hiring? Building? Both?</span><span>Open to remote roles</span></div>
      <a href={`mailto:${SITE_CONFIG.email}`} className="sw-contact-head">
        <Kinetic id="contact-heading" className="" text={"Let’s build\nsomething great."} />
      </a>
      <div className="sw-contact-row">
        <p>A full-stack role, a product that needs shipping end to end, or an AI idea that needs building. Email me; I reply faster than most CI pipelines finish.</p>
        <div className="sw-email">
          <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email} <ArrowUpRight size={22} style={{ display: "inline", verticalAlign: "-2px" }} /></a>
          <button onClick={copyEmail} aria-label={copyState === "copied" ? "Email copied" : "Copy email address"}>{copyState === "copied" ? <Check size={18} /> : <Copy size={18} />}</button>
          <span role="status">{copyState === "copied" ? "Email copied. Say hello!" : copyState === "error" ? "Please select the email address to copy it." : ""}</span>
        </div>
      </div>
    </section>
  );
}
