"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote, Plus } from "lucide-react";
import { TESTIMONIALS } from "@/content/testimonials";
import { SITE_CONFIG } from "@/lib/constants";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const testimonial = TESTIMONIALS[index];

  return (
    <section className="shell section-space testimonial-section" aria-labelledby="testimonial-heading">
      <div className="section-topline"><h2 id="testimonial-heading" className="eyebrow"><span className="orange-dot" /> 05 / BETTER TOGETHER</h2><a href={`${SITE_CONFIG.linkedin}details/recommendations/`} target="_blank" rel="noopener noreferrer" className="text-link">LinkedIn recommendations <ArrowUpRight size={15} /></a></div>
      <div className="testimonial-grid" data-reveal>
        <Quote className="quote-mark" size={70} strokeWidth={1} aria-hidden="true" />
        <div className="testimonial-content">
          <div aria-live="polite" aria-atomic="true">
            <blockquote key={testimonial.id} className="testimonial-excerpt">“{testimonial.excerpt}”</blockquote>
            <div className="testimonial-person"><span className="person-initials" aria-hidden="true">{testimonial.author.split(" ").slice(0, 2).map((name) => name[0]).join("")}</span><div><strong>{testimonial.author}</strong><p>{testimonial.role}<span className="inline-dot">·</span>{testimonial.relationship}</p></div></div>
          </div>
          <details className="full-recommendation" key={testimonial.id}>
            <summary>Read the full recommendation <Plus size={14} /></summary>
            <blockquote>{testimonial.quote}</blockquote>
            <span className="eyebrow">{testimonial.date}</span>
          </details>
        </div>
      </div>
      <div className="testimonial-controls">
        <span className="eyebrow">GOOD PEOPLE. SHARED AMBITION.</span>
        <div><span className="eyebrow">0{index + 1} <span className="muted-heading">/ 0{TESTIMONIALS.length}</span></span><button className="round-button" onClick={() => setIndex((index + TESTIMONIALS.length - 1) % TESTIMONIALS.length)} aria-label="Previous recommendation"><ArrowLeft size={18} /></button><button className="round-button" onClick={() => setIndex((index + 1) % TESTIMONIALS.length)} aria-label="Next recommendation"><ArrowRight size={18} /></button></div>
      </div>
    </section>
  );
}
