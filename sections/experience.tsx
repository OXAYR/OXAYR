import { ArrowDownToLine } from "lucide-react";
import { EXPERIENCE } from "@/content/experience";
import { PROFILE } from "@/content/profile";
import { Kinetic } from "@/components/kinetic";

export function Experience() {
  return (
    <section id="experience" className="sw-sheet sw-sheet--ink sw-enter" aria-labelledby="experience-heading">
      <div className="sw-head">
        <Kinetic id="experience-heading" text={"Learning.\nBuilding."} />
        <p>Building production software since {PROFILE.started} across three teams. Each one made me sharper, and my commit messages better.</p>
      </div>
      <div className="sw-jobs">
        {EXPERIENCE.map((entry, index) => (
          <details className="sw-job" key={entry.id} open={index === 0}>
            <summary>
              <span className="sw-job-company">{entry.company.replace(", Lahore", "")}</span>
              <span className="sw-job-role">{entry.role}{entry.current && <span className="now">NOW</span>}</span>
              <span className="sw-job-period">{entry.period}</span>
              <span className="sw-job-sign" aria-hidden="true" />
            </summary>
            <div className="sw-job-body">
              <p>{entry.description}</p>
              <div className="sw-job-impact">{entry.impact.map((item) => <div key={item.metric}><strong>{item.metric}</strong><span>{item.description}</span></div>)}</div>
              <p className="sw-job-tech">{entry.technologies.join(" · ")}</p>
            </div>
          </details>
        ))}
      </div>
      <div className="sw-edu">
        <span><strong>{PROFILE.education.degree}</strong> · {PROFILE.education.institution} · {PROFILE.education.period}</span>
        <a href={PROFILE.resume} download className="sw-link">Download résumé <ArrowDownToLine size={16} /></a>
      </div>
    </section>
  );
}
