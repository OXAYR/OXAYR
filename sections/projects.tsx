"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/content/projects";
import { PROJECT_PRESENTATION } from "@/content/project-presentation";
import { Kinetic } from "@/components/kinetic";
import { ProjectVisual } from "@/components/project-visual";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const GAP = 1200; // px of depth between posters; must match translateZ step in globals.css
const ordered = [...PROJECTS].sort((a, b) => PROJECT_PRESENTATION[a.slug].number.localeCompare(PROJECT_PRESENTATION[b.slug].number));

/** Depth state of a poster given the camera depth z. Exported for the self-check below. */
export function posterState(z: number, i: number) {
  const rel = z - i * GAP; // > 0: the camera has flown past it
  const opacity = Math.max(0, Math.min(1, 1 - rel / 280, 3 + rel / GAP));
  return { opacity, state: rel > 200 ? "passed" : rel < -GAP / 2 ? "ahead" : "current" };
}
if (process.env.NODE_ENV !== "production") {
  console.assert(posterState(0, 0).state === "current" && posterState(0, 1).state === "ahead" && posterState(GAP, 0).state === "passed", "posterState");
}

export function Projects() {
  const track = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = track.current;
    if (!el || reduced) return;
    const depth = el.querySelector<HTMLElement>(".sw-depth")!;
    const hud = el.querySelector<HTMLElement>(".sw-hud")!;
    const count = el.querySelector<HTMLElement>(".sw-hud-count")!;
    const posters = Array.from(el.querySelectorAll<HTMLElement>(".sw-poster"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -rect.top / (rect.height - window.innerHeight)));
      // Dwell: the camera eases to a stop on each poster (zero speed at every frame), then flies to the next.
      const f = p * (posters.length - 1), k = Math.min(Math.floor(f), posters.length - 2), u = f - k;
      const z = (k + u - Math.sin(2 * Math.PI * u) / (2 * Math.PI)) * GAP;
      depth.style.setProperty("--z", z.toFixed(1));
      hud.style.setProperty("--p", p.toFixed(3));
      count.textContent = `${String(Math.round(p * (posters.length - 1)) + 1).padStart(2, "0")} / ${String(posters.length).padStart(2, "0")}`;
      posters.forEach((poster, i) => {
        const { opacity, state } = posterState(z, i);
        poster.style.setProperty("--o", opacity.toFixed(3));
        poster.dataset.state = state;
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    // Keyboard users: focusing a poster flies the camera to it.
    const focus = (event: FocusEvent) => {
      const i = posters.findIndex((poster) => poster.contains(event.target as Node));
      if (i < 0) return;
      const rect = el.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + rect.top + (i / (posters.length - 1)) * (rect.height - window.innerHeight), behavior: "smooth" });
    };
    // A soft light follows the cursor across the card surface and its border.
    const light = (event: PointerEvent) => {
      const card = (event.target as Element).closest<HTMLElement>(".sw-poster > a");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - r.left}px`);
      card.style.setProperty("--my", `${event.clientY - r.top}px`);
    };
    update();
    el.addEventListener("pointermove", light);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    el.addEventListener("focusin", focus);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      el.removeEventListener("focusin", focus);
      el.removeEventListener("pointermove", light);
      cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return (
    <section id="work" className="sw-work" aria-labelledby="work-heading">
      <div className="sw-work-intro">
        <div className="sw-head">
          <Kinetic id="work-heading" text={"Selected\nwork."} />
          <p>Real products with real users and real deadlines: AI that audits bills, an assistant that builds event sites, tools for foster youth. Scroll, and the camera flies through each one.</p>
        </div>
      </div>
      <div ref={track} className="sw-track" style={{ "--n": ordered.length } as CSSProperties}>
        <div className="sw-stage-3d">
          <ol className="sw-depth">
            {ordered.map((project, i) => {
              const presentation = PROJECT_PRESENTATION[project.slug];
              return (
                <li key={project.slug} className="sw-poster" style={{ "--i": i } as CSSProperties}>
                  <Link href={`/projects/${project.slug}`} aria-label={`${project.title} case study`}>
                    <div className="sw-poster-info">
                      <div className="sw-poster-top">
                        <span className="sw-poster-no" aria-hidden="true">{presentation.number}</span>
                        <span className="sw-label">{project.category}<br />{project.role}</span>
                      </div>
                      <h3>{project.title}</h3>
                      <p className="sw-poster-headline">{presentation.headline}</p>
                      <dl className="sw-poster-foot">
                        <div><dt className="sw-label">Built with</dt><dd>{project.techStack.slice(0, 4).join(" · ")}</dd></div>
                        <div><dt className="sw-label">My part</dt><dd>{project.highlights[0]}</dd></div>
                      </dl>
                      <span className="sw-poster-cta">Read the case study <ArrowUpRight size={16} /></span>
                    </div>
                    <ProjectVisual slug={project.slug} />
                  </Link>
                </li>
              );
            })}
          </ol>
          <div className="sw-hud sw-label" aria-hidden="true">
            <span className="sw-hud-count">01 / {String(ordered.length).padStart(2, "0")}</span>
            <span className="sw-hud-bar"><span /></span>
            <span>Scroll to fly</span>
          </div>
        </div>
      </div>
    </section>
  );
}
