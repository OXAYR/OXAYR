import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { PROJECTS } from "@/content/projects";
import { PROJECT_PRESENTATION } from "@/content/project-presentation";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { PageMotion } from "@/components/page-motion";
import { Kinetic } from "@/components/kinetic";
import { Contact } from "@/sections/contact";

export function CaseStudyClient({ project }: { project: Project }) {
  const presentation = PROJECT_PRESENTATION[project.slug];
  const nextProject = PROJECTS[(PROJECTS.findIndex((item) => item.slug === project.slug) + 1) % PROJECTS.length];
  const chapters = [
    { title: "The challenge", body: <p>{project.challenge}</p> },
    { title: "The approach", body: <p>{project.architecture}</p> },
    { title: "What I built", body: <ul>{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul> },
    ...(project.lessonsLearned ? [{ title: "What I took forward", body: <ul>{project.lessonsLearned.map((lesson) => <li key={lesson}>{lesson}</li>)}</ul> }] : []),
  ];
  return <>
    <Navigation isProject />
    <PageMotion />
    <main id="main-content">
      <article>
        <header className="sw-sheet sw-sheet--red sw-case-hero">
          <Link href="/#work" className="sw-link" style={{ width: "fit-content" }}><ArrowLeft size={16} /> All work</Link>
          <div>
            <Kinetic as="h1" className="" text={`${project.title}.`} />
            <p className="headline" style={{ marginTop: 28 }}>{presentation.headline}</p>
          </div>
          <dl className="sw-case-meta">
            <div><dt>Project</dt><dd>{presentation.number} of {String(PROJECTS.length).padStart(2, "0")}</dd></div>
            <div><dt>Industry</dt><dd>{project.category}</dd></div>
            <div><dt>My role</dt><dd>{project.role}</dd></div>
            <div><dt>Built with</dt><dd>{project.techStack.join(" · ")}</dd></div>
          </dl>
        </header>
        <div className="sw-sheet sw-sheet--paper">
          <div className="sw-case-body">
            <section style={{ borderTop: 0, paddingTop: 0 }}>
              <h2>Behind the build</h2>
              <div className="sw-case-lead">
                <p style={{ fontSize: 24, fontWeight: 700 }}>{presentation.summary}</p>
                {(project.liveUrl || project.githubUrl) && <div className="sw-case-actions">
                  {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="sw-btn">{project.liveLabel ?? "Visit live site"} <ArrowUpRight size={18} /></a>}
                  {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="sw-link">Explore the code <ArrowUpRight size={16} /></a>}
                </div>}
              </div>
            </section>
            {chapters.map((chapter, i) => (
              <section key={chapter.title} className="sw-enter"><h2><span>{String(i + 1).padStart(2, "0")}</span>{chapter.title}</h2>{chapter.body}</section>
            ))}
          </div>
        </div>
        <nav className="sw-sheet sw-sheet--paper" aria-label="Next project" style={{ paddingTop: 0 }}>
          <Link href={`/projects/${nextProject.slug}`} className="sw-next" style={{ borderTop: "2px solid var(--ink)", paddingTop: 16 }}>
            <span><span className="sw-label">Up next</span><strong>{nextProject.title}</strong></span><ArrowUpRight size={56} />
          </Link>
        </nav>
      </article>
      <Contact />
    </main>
    <Footer />
  </>;
}
