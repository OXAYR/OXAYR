"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { TESTIMONIALS } from "@/content/testimonials";
import { SITE_CONFIG } from "@/lib/constants";
import { Kinetic } from "@/components/kinetic";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const t = TESTIMONIALS[index];
  const go = (step: number) => setIndex((index + step + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="sw-sheet sw-sheet--red sw-enter" aria-labelledby="testimonial-heading">
      <div className="sw-head">
        <Kinetic id="testimonial-heading" text={"Said by\nteammates."} />
        <p>Unedited, unpaid, and slightly embarrassing to read. <a className="sw-link" href={`${SITE_CONFIG.linkedin}details/recommendations/`} target="_blank" rel="noopener noreferrer">All on LinkedIn <ArrowUpRight size={15} /></a></p>
      </div>
      <div className="sw-quote">
        <div aria-live="polite" aria-atomic="true" style={{ display: "contents" }}>
          <blockquote key={t.id}>“{t.excerpt}”</blockquote>
          <div className="sw-quote-person">
            <span className="initials" aria-hidden="true">{t.author.split(" ").slice(0, 2).map((n) => n[0]).join("")}</span>
            <div><strong>{t.author}</strong><span>{t.role} · {t.relationship}</span></div>
          </div>
        </div>
        <div className="sw-quote-controls">
          <span className="count">{String(index + 1).padStart(2, "0")} / {String(TESTIMONIALS.length).padStart(2, "0")}</span>
          <button className="sw-square" onClick={() => go(-1)} aria-label="Previous recommendation"><ArrowLeft size={20} /></button>
          <button className="sw-square" onClick={() => go(1)} aria-label="Next recommendation"><ArrowRight size={20} /></button>
        </div>
        <details className="sw-full" key={`full-${t.id}`}>
          <summary>Read the full recommendation</summary>
          <blockquote>{t.quote}</blockquote>
          <p className="sw-label" style={{ marginTop: 10 }}>{t.date}</p>
        </details>
      </div>
    </section>
  );
}
