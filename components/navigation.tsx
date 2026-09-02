"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [{ label: "Work", id: "work" }, { label: "About", id: "about" }, { label: "Experience", id: "experience" }];

export function Navigation({ isProject = false }: { isProject?: boolean }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isProject) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: "-15% 0px -65% 0px" });
    ["hero", ...links.map((link) => link.id), "skills", "contact"].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [isProject]);

  useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); toggleRef.current?.focus(); } };
    const resize = () => { if (window.innerWidth > 760) setOpen(false); };
    document.addEventListener("keydown", close);
    window.addEventListener("resize", resize);
    return () => { document.removeEventListener("keydown", close); window.removeEventListener("resize", resize); };
  }, [open]);

  const sectionHref = (id: string) => `${isProject ? "/" : ""}#${id}`;
  return <header className="site-header">
    <a href="#main-content" className="skip-link">Skip to content</a>
    <div className="shell header-inner">
      <Link href="/" className="wordmark" aria-label="Uzair Maqsood home">uzair<span className="brand-dot">.</span><span className="wordmark-caption">ENGINEER & CREATIVE THINKER</span></Link>
      <nav aria-label="Main navigation" className="desktop-nav">{links.map(({ label, id }) => <a href={sectionHref(id)} key={id} className={active === id ? "active" : ""} aria-current={active === id ? "location" : undefined}>{label}</a>)}</nav>
      <a className="header-contact" href={sectionHref("contact")}>Let’s talk <ArrowUpRight size={16} /></a>
      <button ref={toggleRef} className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation">{open ? <X size={22} /> : <Menu size={22} />}</button>
    </div>
    {open && <div ref={menuRef} id="mobile-navigation" className="mobile-nav" onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget) && event.relatedTarget !== toggleRef.current) setOpen(false); }}>
      <nav aria-label="Mobile navigation">{[...links, { label: "Contact", id: "contact" }].map(({ label, id }, index) => <a key={id} href={sectionHref(id)} onClick={() => setOpen(false)}><span className="eyebrow">0{index + 1}</span>{label}<ArrowUpRight size={24} /></a>)}</nav>
      <p className="eyebrow">BASED IN LAHORE. OPEN TO THE WORLD.</p>
    </div>}
  </header>;
}
