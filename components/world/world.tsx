"use client";

import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { ArrowDown, ArrowUpRight, Check, Copy, X } from "lucide-react";
import { PROJECTS } from "@/content/projects";
import { PROJECT_PRESENTATION } from "@/content/project-presentation";
import { EXPERIENCE } from "@/content/experience";
import { PROFILE } from "@/content/profile";
import { SITE_CONFIG } from "@/lib/constants";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { ORDER, STATIONS, type Station } from "./stations";

const Scene = dynamic(() => import("./scene"), { ssr: false });
const projects = [...PROJECTS].sort((a, b) => PROJECT_PRESENTATION[a.slug].number.localeCompare(PROJECT_PRESENTATION[b.slug].number));

const noop = () => () => {};
let webglCache: boolean | undefined;
const hasWebgl = () => (webglCache ??= (() => { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); })());
const smallQuery = "(max-width: 900px)";
const subscribeSmall = (cb: () => void) => { const m = window.matchMedia(smallQuery); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); };

class Boundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

export function World() {
  const [station, setStation] = useState<Station>("overview");
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);
  const webgl = useSyncExternalStore(noop, hasWebgl, () => true);
  const [progress, setProgress] = useState(0);
  const small = useSyncExternalStore(subscribeSmall, () => window.matchMedia(smallQuery).matches, () => false);
  const motion = !useReducedMotion();
  const root = useRef<HTMLElement>(null);

  const go = useCallback((s: Station) => setStation(s), []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Loader counter: climbs on its own, finishes when the first frames render.
  useEffect(() => {
    if (ready) return;
    const id = setInterval(() => setProgress((p) => Math.min(92, p + Math.max(1, (92 - p) * 0.08))), 60);
    return () => clearInterval(id);
  }, [ready]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setStation("overview"); };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);

  const fallback = <StaticHero />;
  if (!webgl) return <section id="hero" className="w-root" ref={root}>{fallback}</section>;

  return (
    <section id="hero" ref={root} className={`w-root ${ready ? "is-ready" : ""}`} data-station={station} aria-label="An explorable 3D room">
      <div className="w-canvas" aria-hidden="true">
        <Boundary fallback={fallback}>
          <Scene station={station} go={go} motion={motion} active={active} onReady={() => setReady(true)} screen={small ? null : <MonitorSite onClose={() => go("overview")} />} />
        </Boundary>
      </div>

      <div className={`w-loader ${ready ? "is-done" : ""}`} aria-hidden="true">
        <span className="w-loader-num">{ready ? 100 : Math.round(progress)}</span>
        <span className="w-loader-label">Compiling a room. Literally.</span>
      </div>

      <div className="w-intro" hidden={station !== "overview"}>
        <p className="w-kicker"><span className="w-dot" /> Open to remote roles · Lahore, UTC+5</p>
        <h1>Hi, I’m Uzair,<br /><span>a full-stack engineer.</span><br /><span>Yes, I built this room.</span></h1>
        <p className="w-lede">I build products end to end: Next.js and Vue on the front, Django, Rails and Node behind them, and AI features with LangChain. Every object here is code, not a 3D download. Click anything, drag to look around. Nothing breaks. Probably.</p>
        <div className="w-actions">
          <button className="w-btn" onClick={() => go("work")}>See my work <ArrowUpRight size={18} /></button>
          <a className="w-btn w-btn--ghost" href={PROFILE.resume} download>Download résumé</a>
        </div>
      </div>

      <nav className="w-dock" aria-label="Explore the room">
        <button onClick={() => go("overview")} aria-pressed={station === "overview"}>Room</button>
        {ORDER.map((s) => <button key={s} onClick={() => go(s)} aria-pressed={station === s}>{STATIONS[s].label}</button>)}
        <a href="#work">Scroll <ArrowDown size={14} /></a>
      </nav>

      {station !== "overview" && station !== "work" && <Panel station={station} onClose={() => go("overview")} go={go} />}
      {station === "work" && (
        <div className="w-work-hint">
          <span>A real web page, on a 3D monitor, in a web page. Click a project.</span>
          <button className="w-icon" onClick={() => go("overview")} aria-label="Back to the room"><X size={18} /></button>
        </div>
      )}
      {/* Readers and small screens also get the projects as a plain list. */}
      {station === "work" && <div className="w-work-list" data-lenis-prevent><MonitorList /></div>}
    </section>
  );
}

function MonitorSite({ onClose }: { onClose: () => void }) {
  return (
    <div className="w-screen">
      <div className="w-screen-bar"><span /><span /><span /><b>uzair.dev/work</b><button onClick={onClose}>Back to room</button></div>
      <div className="w-screen-body" data-lenis-prevent>
        <p className="w-screen-kicker">Selected work · {projects.length} projects</p>
        <MonitorList />
      </div>
    </div>
  );
}

function MonitorList() {
  return (
    <ol className="w-projects">
      {projects.map((p) => (
        <li key={p.slug}>
          <a href={`/projects/${p.slug}`}>
            <span className="n">{PROJECT_PRESENTATION[p.slug].number}</span>
            <span className="t">{p.title}<small>{PROJECT_PRESENTATION[p.slug].summary}</small></span>
            <span className="c">{p.role}</span>
            <ArrowUpRight size={20} />
          </a>
        </li>
      ))}
    </ol>
  );
}

function Panel({ station, onClose, go }: { station: Station; onClose: () => void; go: (s: Station) => void }) {
  const next = ORDER[(ORDER.indexOf(station) + 1) % ORDER.length];
  return (
    <aside className="w-panel" key={station} aria-live="polite" data-lenis-prevent>
      <div className="w-panel-top">
        <span className="w-kicker">{STATIONS[station].label}</span>
        <button className="w-icon" onClick={onClose} aria-label="Back to the room"><X size={18} /></button>
      </div>
      {station === "about" && (
        <>
          <h2>That’s me on the wall. Better lighting than real life.</h2>
          <p>Full-stack engineer in Lahore with almost four years of production experience: Next.js, Vue and React Native on the front, Django, Ruby on Rails and Node.js on the back, LangChain for AI.</p>
          <p>Software Engineer at Folium AI. I’ve led the frontend on BillWell, an AI billing platform, and led the build of an HRM platform end to end.</p>
          <a className="w-link" href="#about">Read more <ArrowDown size={15} /></a>
        </>
      )}
      {station === "skills" && (
        <>
          <h2>Every book on this shelf is a tool I actually use. No decorative spines.</h2>
          <dl className="w-skills">
            <div><dt>Interfaces</dt><dd>React · Next.js · Vue 3 · TypeScript · React Native</dd></div>
            <div><dt>Backend</dt><dd>Django · Ruby on Rails · Node.js · PostgreSQL · GraphQL</dd></div>
            <div><dt>Delivery</dt><dd>Tailwind · shadcn/ui · Turborepo · Docker · CI/CD</dd></div>
            <div><dt>AI</dt><dd>LangChain · Claude · Copilot · ChatGPT</dd></div>
          </dl>
        </>
      )}
      {station === "experience" && (
        <>
          <h2>Three teams since {PROFILE.started}. Every one still answers my messages.</h2>
          <ol className="w-jobs">
            {EXPERIENCE.map((job) => (
              <li key={job.id}><strong>{job.company.replace(", Lahore", "")}</strong><span>{job.role} · {job.period}</span><em>{job.impact[0].metric}: {job.impact[0].description}</em></li>
            ))}
          </ol>
          <a className="w-link" href="#experience">Full experience <ArrowDown size={15} /></a>
        </>
      )}
      {station === "contact" && <ContactPanel />}
      <button className="w-next" onClick={() => go(next)}>Next: {STATIONS[next].label} <ArrowUpRight size={16} /></button>
    </aside>
  );
}

function ContactPanel() {
  const [copied, setCopied] = useState<"idle" | "ok" | "error">("idle");
  const copy = async () => {
    try { await navigator.clipboard.writeText(SITE_CONFIG.email); setCopied("ok"); } catch { setCopied("error"); }
    setTimeout(() => setCopied("idle"), 3500);
  };
  return (
    <>
      <h2>The moon’s nice. Your product could be nicer.</h2>
      <p>Hiring a full-stack engineer, or building something with Next.js, Django, Rails or AI? Tell me about it. I reply faster than most CI pipelines finish.</p>
      <div className="w-email">
        <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
        <button className="w-icon" onClick={copy} aria-label={copied === "ok" ? "Email copied" : "Copy email address"}>{copied === "ok" ? <Check size={18} /> : <Copy size={18} />}</button>
      </div>
      <p role="status" className="w-status">{copied === "ok" ? "Copied. Say hello!" : copied === "error" ? "Select the address to copy it." : ""}</p>
      <div className="w-actions">
        <a className="w-btn" href={SITE_CONFIG.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={16} /></a>
        <a className="w-btn w-btn--ghost" href={SITE_CONFIG.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={16} /></a>
      </div>
    </>
  );
}

function StaticHero() {
  return (
    <div className="w-intro w-intro--static">
      <h1>Hi, I’m Uzair,<br /><span>a full-stack engineer.</span></h1>
      <p className="w-lede">I build products end to end: Next.js and Vue frontends, Django and Rails backends, and AI features with LangChain. Based in Lahore, open to remote roles.</p>
      <div className="w-actions"><a className="w-btn" href="#work">See my work <ArrowDown size={18} /></a><a className="w-btn w-btn--ghost" href={PROFILE.resume} download>Résumé PDF</a></div>
    </div>
  );
}
