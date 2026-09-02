import { ArrowUpRight, Braces, Box, Layers, WandSparkles } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

const toolkit = [
  { title: "Interfaces & interaction", icon: Braces, description: "The part people see, touch, and remember.", skills: ["React", "Next.js", "Vue 3", "TypeScript", "React Native"] },
  { title: "Systems & structure", icon: Box, description: "A reliable foundation behind every screen.", skills: ["Django", "Node.js", "REST APIs", "PostgreSQL", "GraphQL"] },
  { title: "Craft & delivery", icon: Layers, description: "From the first component to the final deploy.", skills: ["Tailwind CSS", "shadcn/ui", "Turborepo", "Docker", "CI/CD"] },
  { title: "A smarter workflow", icon: WandSparkles, description: "AI for exploration. Engineering judgment throughout.", skills: ["GitHub Copilot", "Claude", "ChatGPT", "AI workflows"] },
];

export function Skills() {
  return <section id="skills" className="toolkit-section" aria-labelledby="skills-heading"><div className="shell section-space">
    <div className="section-topline"><span className="eyebrow"><span className="orange-dot" /> 04 / THE TOOLKIT</span><a className="text-link" href={SITE_CONFIG.github} target="_blank" rel="noopener noreferrer">Explore my GitHub <ArrowUpRight size={16} /></a></div>
    <div className="section-heading"><h2 id="skills-heading">The right tools.<br /><span className="serif-word">Used with intention.</span></h2></div>
    <div className="toolkit-grid">{toolkit.map(({ title, icon: Icon, description, skills }) => <div className="toolkit-item" key={title}><Icon size={25} strokeWidth={1.4} /><h3>{title}</h3><p>{description}</p><div className="toolkit-tags">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>)}</div>
  </div></section>;
}
