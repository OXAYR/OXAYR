import Image from "next/image";
import { ArrowUpRight, Asterisk, Globe2, MessagesSquare, Layers3 } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { PROFILE } from "@/content/profile";
import { DepthSurface } from "@/components/depth-surface";

export function About() {
  return (
    <section id="about" className="about-section" aria-labelledby="about-heading">
      <div className="shell section-space">
        <div className="section-topline"><span className="eyebrow"><span className="orange-dot" /> 02 / THE PERSON BEHIND THE PIXELS</span><span className="eyebrow">CURIOUS BY DEFAULT</span></div>
        <div className="personal-about">
          <div className="portrait-composition" data-reveal>
            <div className="portrait-orbit" aria-hidden="true" />
            <DepthSurface className="portrait-depth">
              <figure className="portrait-card">
                <div className="portrait-image"><Image src={PROFILE.portrait} width={500} height={500} sizes="(max-width: 760px) 80vw, 360px" alt="Muhammad Uzair Maqsood" /></div>
                <figcaption><span>Uzair Maqsood<span>ENGINEER. BUILDER. ALWAYS LEARNING.</span></span><Asterisk size={27} /></figcaption>
              </figure>
            </DepthSurface>
            <div className="portrait-stamp"><Asterisk size={17} /><span>ROOTED IN LAHORE.<br />OPEN TO THE WORLD.</span></div>
            <span className="portrait-coordinate eyebrow">31.5204° N / 74.3587° E</span>
          </div>
          <div className="about-copy personal-copy" data-reveal>
            <h2 id="about-heading">An engineer’s mind.<br />A maker’s <span className="serif-word">instinct.</span></h2>
            <p className="about-lead">I’m Uzair. I care about how things work.<br /><span>And how they feel to use.</span></p>
            <p>I’m a full-stack developer with almost four years of experience, grounded in frontend engineering. I build web experiences with React, Next.js, and Vue, and mobile interfaces with React Native.</p>
            <p>At Folium AI, I work on frontend architecture, shared component libraries, and authentication. I’m also growing my backend practice through hands-on contributions to Django REST Framework APIs.</p>
            <p>The part I enjoy most? Making a complicated thing feel simple—and leaving a thoughtful foundation for the next person.</p>
            <a href={SITE_CONFIG.linkedin} target="_blank" rel="noopener noreferrer" className="text-link">Get to know me on LinkedIn <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="working-principles" data-reveal>
          <div><Globe2 size={21} /><h3>Based here. Thinking globally.</h3><p>Lahore, Pakistan · UTC+5.<br />Open to joining a remote product team.</p></div>
          <div><MessagesSquare size={21} /><h3>Clear communication, always.</h3><p>{PROFILE.languages[0]}<br />{PROFILE.languages[1]}</p></div>
          <div><Layers3 size={21} /><h3>Built for the next chapter.</h3><p>Reusable components, accessible interfaces,<br />and performance that holds up.</p></div>
        </div>
      </div>
    </section>
  );
}
