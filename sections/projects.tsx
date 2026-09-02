import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/content/projects";
import { PROJECT_PRESENTATION } from "@/content/project-presentation";
import { ProjectPreview } from "@/components/project-preview";
import { DepthSurface } from "@/components/depth-surface";

const lead = PROJECTS.find((project) => project.slug === "nhs-dashboard")!;
const featured = ["hijaz-world", "car-rental"];

export function Projects() {
  return (
    <section id="work" className="section-space shell" aria-labelledby="work-heading">
      <div className="section-topline"><span className="eyebrow"><span className="orange-dot" /> 01 / SELECTED WORK</span><span className="eyebrow">A FEW THINGS I’VE HELPED BRING TO LIFE</span></div>
      <div className="section-heading" data-reveal><h2 id="work-heading">Good work.<br /><span className="serif-word">Real purpose.</span></h2><p>A closer look at the problems, decisions,<br />and details behind the finished interface.</p></div>
      <article className="featured-work" data-reveal>
        <Link href={`/projects/${lead.slug}`} className="featured-work-link" aria-label={`View ${lead.title} case study`}>
          <div className="featured-work-story">
            <span className="eyebrow">01 / FEATURED CASE STUDY</span>
            <div><span className="featured-industry">{lead.category} · {lead.year}</span><h3>Clarity for <br />the people <br /><span className="serif-word">who care.</span></h3><p>Making complex clinical data easier to navigate, understand, and act on.</p></div>
            <div><span className="featured-project-name">{lead.title}</span><div className="project-tags">{lead.techStack.slice(0, 3).map((tech) => <span key={tech}>{tech}</span>)}</div></div>
            <span className="featured-case-link">Inside the project <ArrowRight size={18} /></span>
          </div>
          <DepthSurface className="featured-work-art"><ProjectPreview slug={lead.slug} /></DepthSurface>
        </Link>
      </article>
      <div className="project-grid selected-pair">
        {featured.map((slug) => {
          const project = PROJECTS.find((item) => item.slug === slug)!;
          return (
            <article className="project-card" key={slug} data-reveal>
              <Link href={`/projects/${slug}`} className="project-link" aria-label={`View ${project.title} case study`}>
                <DepthSurface><ProjectPreview slug={slug} /></DepthSurface>
                <div className="project-info">
                  <div><span className="eyebrow">{project.category} <span className="inline-dot">/</span> {project.year}</span><h3>{project.title}<ArrowUpRight size={24} /></h3><p>{PROJECT_PRESENTATION[slug].summary}</p></div>
                  <div className="project-tags">{project.techStack.slice(0, 3).map((tech) => <span key={tech}>{tech}</span>)}</div>
                </div>
              </Link>
            </article>
          );
        })}
      </div>
      <div className="project-archive" data-reveal>
        <div className="archive-intro"><span className="eyebrow">MORE TO EXPLORE</span><p>Different problems.<br />The same curiosity.</p></div>
        <div className="archive-list">
          {PROJECTS.filter((project) => !featured.includes(project.slug) && project.slug !== lead.slug).map((project) => (
            <Link href={`/projects/${project.slug}`} key={project.slug}>
              <span className="archive-number eyebrow">{PROJECT_PRESENTATION[project.slug].number}</span>
              <span className="archive-title">{project.title}<small>{PROJECT_PRESENTATION[project.slug].summary}</small></span>
              <span className="archive-category eyebrow">{project.category}</span><ArrowUpRight size={21} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
