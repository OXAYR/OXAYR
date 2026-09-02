import { ArrowDownRight } from "lucide-react";
import { PROFILE } from "@/content/profile";

export function Impact() {
  return (
    <section className="impact-section shell" aria-labelledby="impact-heading" data-reveal>
      <div className="impact-intro">
        <h2 id="impact-heading" className="eyebrow">THE DETAILS ADD UP.</h2>
        <p>Thoughtful work.<br />Measurable impact.</p>
        <a href="#experience" className="text-link">Behind the numbers <ArrowDownRight size={15} /></a>
      </div>
      <dl className="impact-numbers">
        {PROFILE.highlights.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd className="impact-number">{item.value}<span>{item.suffix}</span></dd>
            <dd className="impact-detail">{item.detail}<span>{item.company}</span></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
