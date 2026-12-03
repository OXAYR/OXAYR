import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { SkillGlobe } from "@/components/skill-globe";
import { Kinetic } from "@/components/kinetic";

const toolkit = [
  { title: "Interfaces & interaction", description: "The part people see, touch and remember.", skills: ["React", "Next.js", "Vue 3", "TypeScript", "React Native"] },
  { title: "Systems & structure", description: "A reliable foundation behind every screen.", skills: ["Django", "Ruby on Rails", "Node.js", "PostgreSQL", "GraphQL"] },
  { title: "Craft & delivery", description: "From the first component to the final deploy.", skills: ["Tailwind CSS", "shadcn/ui", "Turborepo", "Docker", "CI/CD"] },
  { title: "AI, in product and process", description: "LangChain features for users. AI tools for speed. Judgment throughout.", skills: ["LangChain", "Claude", "GitHub Copilot", "ChatGPT"] },
];

export function Skills() {
  return (
    <section id="skills" className="sw-sheet sw-sheet--paper sw-enter" aria-labelledby="skills-heading">
      <div className="sw-head">
        <Kinetic id="skills-heading" text={"The right\ntools."} />
        <p>Each constellation is one family of tools, front to back plus the AI bits. Hover or tap a family to fly the globe to it. <a className="sw-link" href={SITE_CONFIG.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={15} /></a></p>
      </div>
      <SkillGlobe toolkit={toolkit} />
    </section>
  );
}
