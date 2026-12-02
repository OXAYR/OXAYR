"use client";

import Image from "next/image";
import { useRef, type PointerEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { PROFILE } from "@/content/profile";
import { Kinetic } from "@/components/kinetic";

export function About() {
  const card = useRef<HTMLDivElement>(null);
  // The portrait plate turns toward the cursor; its caption and outline sit on separate depth planes.
  const tilt = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = event.currentTarget.getBoundingClientRect();
    card.current?.style.setProperty("--px", ((event.clientX - r.left) / r.width - 0.5).toFixed(3));
    card.current?.style.setProperty("--py", ((event.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  const reset = () => { card.current?.style.removeProperty("--px"); card.current?.style.removeProperty("--py"); };

  return (
    <section id="about" className="sw-sheet sw-sheet--paper sw-enter" aria-labelledby="about-heading">
      <div className="sw-head">
        <Kinetic id="about-heading" text={"An engineer’s mind.\nA maker’s instinct."} />
      </div>
      <div className="sw-about-grid">
        <figure className="sw-portrait" onPointerMove={tilt} onPointerLeave={reset}>
          <div ref={card} className="sw-portrait-card">
            <svg className="sw-portrait-ring" viewBox="0 0 400 400" aria-hidden="true">
              <defs><path id="portrait-ring" d="M200,200 m-182,0 a182,182 0 1,1 364,0 a182,182 0 1,1 -364,0" /></defs>
              <text><textPath href="#portrait-ring" textLength="1140" lengthAdjust="spacing">Frontend engineer · Lahore, Pakistan · Building since {PROFILE.started} · Open to remote ·</textPath></text>
            </svg>
            <div className="sw-portrait-disc"><Image src={PROFILE.portrait} width={500} height={500} sizes="(max-width: 900px) 70vw, 34vw" alt="Muhammad Uzair Maqsood" /></div>
          </div>
          <figcaption className="sw-label">Uzair Maqsood <span>Software Engineer, Folium AI</span></figcaption>
        </figure>
        <div className="sw-about-copy">
          <p className="lead">I care about how things work. And how they feel to use.</p>
          <p>I’m a full-stack developer with almost four years of experience, grounded in frontend engineering. I build web experiences with React, Next.js and Vue, and mobile interfaces with React Native.</p>
          <p>At Folium AI, I work on frontend architecture, shared component libraries and authentication. I’m also growing my backend practice through hands-on contributions to Django REST Framework APIs.</p>
          <p>The part I enjoy most? Making a complicated thing feel simple, and leaving a thoughtful foundation for the next person.</p>
          <a href={SITE_CONFIG.linkedin} target="_blank" rel="noopener noreferrer" className="sw-link" style={{ width: "fit-content" }}>Get to know me on LinkedIn <ArrowUpRight size={16} /></a>
        </div>
        <dl className="sw-facts">
          <div><dt>Based in Lahore</dt><dd>Pakistan · UTC+5. Open to joining a remote product team.</dd></div>
          <div><dt>Clear communication</dt><dd>{PROFILE.languages[0]} · {PROFILE.languages[1]}</dd></div>
          <div><dt>Built to last</dt><dd>Reusable components, accessible interfaces and performance that holds up.</dd></div>
        </dl>
      </div>
    </section>
  );
}
