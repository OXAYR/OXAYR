"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play, MoveUpRight } from "lucide-react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import type { SculptureFinish } from "@/animations/brand-sculpture";

const Scene = dynamic(() => import("@/animations/brand-sculpture"), {
  ssr: false,
  loading: () => <SculptureFallback />,
});

const finishes = [
  { id: "copper", label: "Satin copper" },
  { id: "chrome", label: "Liquid chrome" },
  { id: "structure", label: "The structure" },
] as const;

function SculptureFallback() {
  return <div className="sculpture-fallback" aria-hidden="true"><div /><div /><div /></div>;
}

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <SculptureFallback /> : this.props.children; }
}

export function Sculpture() {
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [finePointer, setFinePointer] = useState(false);
  const [finish, setFinish] = useState<SculptureFinish>("copper");
  const reducedMotion = useReducedMotion();
  const figureRef = useRef<HTMLElement>(null);
  const scrollProgress = useRef(0);

  useEffect(() => {
    const figure = figureRef.current;
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting) {
        setReady(true);
        setFinePointer(pointer.matches);
      }
    });
    if (figure) observer.observe(figure);
    const onVisibility = () => setPageVisible(!document.hidden);
    const onPointer = () => setFinePointer(pointer.matches);
    document.addEventListener("visibilitychange", onVisibility);
    pointer.addEventListener("change", onPointer);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      pointer.removeEventListener("change", onPointer);
    };
  }, []);

  useEffect(() => {
    if (!visible || reducedMotion) return;
    let frame: number | null = null;
    const update = () => {
      if (frame !== null) return;
      frame = requestAnimationFrame(() => {
        frame = null;
        const bounds = figureRef.current?.getBoundingClientRect();
        if (bounds) scrollProgress.current = Math.max(0, Math.min(1, -bounds.top / bounds.height));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [visible, reducedMotion]);

  return (
    <figure ref={figureRef} className={`sculpture-frame finish-${finish}`} aria-label="A twisting three-dimensional ribbon sculpture">
      <div className="sculpture-aura" aria-hidden="true" />
      <div className="sculpture-orbit" aria-hidden="true" />
      <div className="sculpture-orbit orbit-two" aria-hidden="true" />
      <span className="sculpture-cross cross-top" aria-hidden="true">+</span>
      <span className="sculpture-cross cross-bottom" aria-hidden="true">+</span>
      <div className="sculpture-coordinate eyebrow">FIG. 01 / AN EXERCISE IN CURIOSITY</div>
      <div className={`sculpture-canvas ${finePointer && !reducedMotion ? "is-draggable" : ""}`} aria-hidden="true">
        <SceneBoundary>
          {ready ? <Scene animate={!paused && !reducedMotion && visible && pageVisible} interactive={finePointer && !reducedMotion && visible} finish={finish} scrollProgress={scrollProgress} /> : <SculptureFallback />}
        </SceneBoundary>
      </div>
      <div className="sculpture-shadow" aria-hidden="true" />
      <div className="sculpture-label"><span className="label-pin" /><span>One continuous idea.<br />A different perspective.</span><MoveUpRight size={18} /></div>
      <div className="sculpture-controls">
        <div className="finish-picker" role="group" aria-label="Sculpture material">
          {finishes.map((item) => (
            <button key={item.id} className={`finish-swatch swatch-${item.id}`} aria-label={item.label} aria-pressed={finish === item.id} title={item.label} onClick={() => setFinish(item.id)}><span /></button>
          ))}
        </div>
        <span className="finish-name" aria-live="polite">{finishes.find((item) => item.id === finish)?.label}</span>
        <button className="motion-toggle" onClick={() => setPaused(!paused)} disabled={reducedMotion} aria-label={reducedMotion ? "Animation disabled by reduced motion preference" : paused ? "Play sculpture animation" : "Pause sculpture animation"} aria-pressed={paused || reducedMotion}>
          {paused || reducedMotion ? <Play size={12} /> : <Pause size={12} />}<span>{reducedMotion ? "STILL" : paused ? "PLAY" : "PAUSE"}</span>
        </button>
      </div>
      <figcaption><span className="eyebrow">{finePointer && !reducedMotion ? "DRAG TO FIND YOUR PERSPECTIVE" : "SAME IDEA. DIFFERENT MATERIALS."}</span><span className="eyebrow">BUILT WITH CURIOSITY ↗</span></figcaption>
    </figure>
  );
}
