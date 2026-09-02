import Image from "next/image";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { Sculpture } from "@/components/sculpture";
import { PROFILE } from "@/content/profile";

export function Hero() {
  return (
    <section id="hero" className="hero shell" aria-labelledby="hero-heading">
      <div className="hero-topline">
        <span className="eyebrow">MUHAMMAD UZAIR MAQSOOD / FULL-STACK DEVELOPER</span>
        <span className="availability"><span /> Open to remote opportunities</span>
      </div>
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="hero-kicker"><span className="tiny-line" /> A LITTLE LOGIC. A LOT OF INTENTION.</div>
          <h1 id="hero-heading">
            <span className="hero-line">Thoughtful</span>
            <span className="hero-line">interfaces.</span>
            <span className="hero-line hero-last-line"><span className="muted-heading">Solid</span> <span className="serif-word">engineering.</span></span>
          </h1>
          <p><strong className="hero-positioning">{PROFILE.positioning}</strong>I turn complex ideas into considered web and mobile experiences—with React, Next.js, Vue, and Django.</p>
          <div className="hero-actions">
            <a href="#work" className="button button-dark">Explore my work <ArrowDown size={17} /></a>
            <a className="text-link" href={PROFILE.resume} download>Download résumé <Download size={16} /></a>
          </div>
          <a className="hero-proof" href="#about">
            <Image src={PROFILE.portrait} width={44} height={44} alt="" className="hero-avatar" sizes="44px" />
            <span><strong>Hi, I’m Uzair. Building since {PROFILE.started}.</strong>Currently shaping products at Folium AI. <ArrowUpRight size={11} /></span>
          </a>
        </div>
        <Sculpture />
      </div>
      <div className="hero-bottom">
        <span className="eyebrow">BASED IN LAHORE, PAKISTAN <span className="inline-dot">·</span> WORKING WORLDWIDE</span>
        <a href="#work" className="eyebrow scroll-cue">SCROLL TO EXPLORE <ArrowDown size={15} /></a>
      </div>
      <div className="technology-strip">
        <span className="eyebrow">MY EVERYDAY TOOLKIT</span>
        <div><span>React<span className="tech-spark">✳</span></span><span>Next.js</span><span>TypeScript<span className="tech-square">TS</span></span><span>Vue<span className="tech-v">∨</span></span><span>Django<span className="tech-code">/</span></span></div>
        <a href="#skills" aria-label="Explore my full toolkit"><ArrowUpRight size={23} /></a>
      </div>
    </section>
  );
}
