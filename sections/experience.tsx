import { ArrowDownToLine, ArrowUpRight, FileText, Plus } from "lucide-react";
import { EXPERIENCE } from "@/content/experience";
import { PROFILE } from "@/content/profile";

export function Experience() {
  return (
    <section id="experience" className="shell section-space" aria-labelledby="experience-heading">
      <div className="section-topline"><span className="eyebrow"><span className="orange-dot" /> 03 / EXPERIENCE</span><a className="text-link" href={PROFILE.resume} download>Get my résumé <ArrowDownToLine size={16} /></a></div>
      <div className="section-heading" data-reveal><h2 id="experience-heading">Learning. Building.<br /><span className="serif-word">Moving forward.</span></h2><p>Building production software since {PROFILE.started}.<br />Three teams. A steadily growing perspective.</p></div>
      <div className="experience-list" data-reveal>
        {EXPERIENCE.map((entry, index) => (
          <details className="experience-item" key={entry.id} open={index === 0}>
            <summary>
              <span className="experience-index eyebrow">0{index + 1}</span>
              <span className="experience-company"><strong>{entry.company.replace(", Lahore", "")}</strong><span>{entry.role}</span></span>
              <span className="experience-period">{entry.current && <span className="current-badge">CURRENT</span>}<span>{entry.period}</span></span>
              <Plus className="experience-expand" size={22} />
            </summary>
            <div className="experience-detail">
              <p>{entry.description}</p>
              <div className="experience-impacts">{entry.impact.map((item) => <div key={item.metric}><strong>{item.metric}</strong><span>{item.description}</span></div>)}</div>
              <div className="project-tags">{entry.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
            </div>
          </details>
        ))}
      </div>
      <div className="education-line"><span className="eyebrow">THE FOUNDATION</span><span>{PROFILE.education.degree} <span className="inline-dot">·</span> {PROFILE.education.institution}</span><span>{PROFILE.education.period}</span></div>
      <div className="resume-banner" data-reveal>
        <span className="resume-symbol"><FileText size={26} strokeWidth={1.2} /></span>
        <div><span className="eyebrow">THE WHOLE PICTURE, IN ONE PAGE.</span><h3>Experience you can take with you.</h3><p>My background, skills, and results. Ready for your hiring team.</p></div>
        <div className="resume-banner-actions"><a href={PROFILE.resume} download className="button button-dark">Download résumé <ArrowDownToLine size={16} /></a><a href={PROFILE.resume} target="_blank" rel="noopener noreferrer" className="text-link">View PDF <ArrowUpRight size={15} /></a></div>
      </div>
    </section>
  );
}
