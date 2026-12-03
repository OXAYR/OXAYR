"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [{ label: "Work", id: "work" }, { label: "About", id: "about" }, { label: "Experience", id: "experience" }, { label: "Contact", id: "contact" }];

export function Navigation({ isProject = false }: { isProject?: boolean }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    if (isProject) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["hero", "work", "about", "experience", "skills", "contact"].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [isProject]);

  return (
    <header className="sw-nav">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Link href="/" className="sw-mark" aria-label="Uzair Maqsood home">uzair<span>.</span></Link>
      <nav aria-label="Main navigation">
        {links.map(({ label, id }) => (
          <a key={id} href={`${isProject ? "/" : ""}#${id}`} aria-current={active === id ? "location" : undefined}>{label}</a>
        ))}
      </nav>
    </header>
  );
}
