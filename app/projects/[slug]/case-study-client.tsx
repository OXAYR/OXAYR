import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { PROJECTS } from "@/content/projects";
import { PROJECT_PRESENTATION } from "@/content/project-presentation";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { ProjectPreview } from "@/components/project-preview";
import { Contact } from "@/sections/contact";

export function CaseStudyClient({ project }: { project: Project }) {
  const presentation = PROJECT_PRESENTATION[project.slug];
  const nextProject = PROJECTS[(PROJECTS.findIndex((item) => item.slug === project.slug) + 1) % PROJECTS.length];
  return <><Navigation isProject /><main id="main-content"><article className="shell case-study">
    <Link href="/#work" className="text-link"><ArrowLeft size={15} /> Back to selected work</Link>
    <header className="case-header"><span className="eyebrow">SELECTED WORK / {presentation.number}</span><h1>{project.title}<span className="brand-dot">.</span></h1><p>{presentation.headline}</p><dl className="case-meta"><div><dt>INDUSTRY</dt><dd>{project.category}</dd></div><div><dt>YEAR</dt><dd>{project.year}</dd></div><div><dt>BUILT WITH</dt><dd>{project.techStack.join(" · ")}</dd></div></dl></header>
    <figure className="case-hero"><ProjectPreview slug={project.slug} /><figcaption>Illustrative interface concept created for this portfolio. The engineering story below describes the project.</figcaption></figure>
    <div className="case-body"><aside className="case-aside"><span className="eyebrow">BEHIND THE BUILD</span><p>{presentation.summary}</p><div className="case-actions">{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="button button-dark">Visit live site <ArrowUpRight size={16} /></a>}{project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="button button-outline">Explore the code <ArrowUpRight size={16} /></a>}</div></aside><div className="case-content">
      <section><h2><span>01</span>The challenge</h2><p>{project.challenge}</p></section>
      <section><h2><span>02</span>The approach</h2><p>{project.architecture}</p></section>
      <section><h2><span>03</span>What improved</h2><ul>{project.performanceWins.map((win) => <li key={win}>{win}</li>)}</ul></section>
      <section><h2><span>04</span>What I took forward</h2><ul>{project.lessonsLearned.map((lesson) => <li key={lesson}>{lesson}</li>)}</ul></section>
    </div></div>
    <div className="case-next"><Link href="/#work" className="text-link"><ArrowLeft size={15} /> All projects</Link><Link href={`/projects/${nextProject.slug}`}><span><span className="eyebrow">UP NEXT</span><strong>{nextProject.title}</strong></span><ArrowUpRight size={31} /></Link></div>
  </article><Contact /></main><Footer /></>;
}
