import type { ReactNode } from "react";

/** Illustrative interface for each project card: drawn in HTML/CSS, labeled as illustrative, no screenshots or client data. */
const VISUALS: Record<string, { url: string; body: ReactNode }> = {
  timechange: {
    url: "TimeChange · Admin",
    body: (
      <div className="pv-split">
        <div className="pv-chat">
          <p className="pv-msg pv-msg--me">Set up our spring product launch, 200 guests, Friday evening.</p>
          <p className="pv-msg"><b>Emily</b>Done. I created the event, its own tenant, and a site for it:<span className="pv-chip pv-chip--hot">Event site is live</span></p>
          <p className="pv-typing"><span /><span /><span /></p>
        </div>
        <div className="pv-site">
          <span className="pv-eyebrow">Friday · 7 pm</span>
          <strong>Spring Product Launch</strong>
          <span className="pv-line" /><span className="pv-line pv-line--short" />
          <span className="pv-btn">RSVP</span>
        </div>
      </div>
    ),
  },
  billwell: {
    url: "BillWell · Review",
    body: (
      <div className="pv-table">
        <div className="pv-tr pv-th"><span>Line item</span><span>Billed</span><span>Expected</span></div>
        <div className="pv-tr"><span>Consultation</span><span>$180</span><span>$180</span></div>
        <div className="pv-tr pv-tr--flag"><span>Lab panel <em>Duplicate charge</em></span><span>$240</span><span>$120</span></div>
        <div className="pv-tr"><span>Follow-up</span><span>$90</span><span>$90</span></div>
        <div className="pv-tr pv-tr--flag"><span>Imaging <em>Code mismatch</em></span><span>$410</span><span>$355</span></div>
        <div className="pv-ai"><span className="pv-pulse" />AI review: 2 differences found</div>
      </div>
    ),
  },
  "foster-ferret": {
    url: "FosterFerret",
    body: (
      <div className="pv-split">
        <div className="pv-card">
          <span className="pv-eyebrow">Weekly check-in</span>
          <strong>How are you feeling this week?</strong>
          <div className="pv-moods">{[0, 1, 2, 3, 4].map((m) => <span key={m} className={m === 3 ? "on" : undefined} />)}</div>
          <span className="pv-note">Private. Only your caseworker sees this.</span>
        </div>
        <div className="pv-card">
          <span className="pv-eyebrow">The Burrow</span>
          <strong>Ferret Funds</strong>
          <span className="pv-row"><span className="pv-dot" />School supplies</span>
          <span className="pv-row"><span className="pv-dot" />Personal care</span>
          <span className="pv-btn">Request</span>
        </div>
      </div>
    ),
  },
  "seed-funds": {
    url: "Seed Funds · Wallet",
    body: (
      <div className="pv-stack">
        <div className="pv-wallet"><span className="pv-eyebrow">Available funds</span><strong>$250.00</strong><span className="pv-note">Assigned by your caseworker</span></div>
        <div className="pv-grid3">
          {["Books", "Clothing", "Tech"].map((v) => <div key={v} className="pv-vendor"><span className="pv-thumb" />{v}<em>Vendor</em></div>)}
        </div>
      </div>
    ),
  },
  "hrm-platform": {
    url: "HRM · People",
    body: (
      <div className="pv-stack">
        {[["AK", "People Ops", "On leave · Fri"], ["SR", "Engineering", "Onboarding"], ["MN", "Design", "Review due"], ["ZH", "Finance", "Active"]].map(([i, team, status], n) => (
          <div key={i} className="pv-person"><span className="pv-avatar">{i}</span><span>{team}<em>Team</em></span><span className={`pv-chip ${n === 1 ? "pv-chip--hot" : ""}`}>{status}</span></div>
        ))}
      </div>
    ),
  },
  "hijaz-world": {
    url: "Hijaz World · Learn",
    body: (
      <div className="pv-stack">
        {[["Your library", 72], ["Live lessons", 45], ["Assessments", 88]].map(([t, p]) => (
          <div key={t} className="pv-course"><span>{t}</span><span className="pv-progress"><span style={{ width: `${p}%` }} /></span></div>
        ))}
      </div>
    ),
  },
  "nhs-dashboard": {
    url: "NHS Dashboard · Overview",
    body: (
      <div className="pv-stack">
        <div className="pv-grid3">{["Patients", "Reports", "Alerts"].map((k) => <div key={k} className="pv-kpi"><span className="pv-line pv-line--short" />{k}</div>)}</div>
        <svg className="pv-chart" viewBox="0 0 300 90" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 70 C40 66 50 40 90 46 S150 70 180 38 S230 30 260 20 S290 14 300 12 300 12 V90 H0Z" fill="#e07a4f22" />
          <path d="M0 70 C40 66 50 40 90 46 S150 70 180 38 S230 30 260 20 S290 14 300 12" fill="none" stroke="#e07a4f" strokeWidth="2.5" />
        </svg>
      </div>
    ),
  },
};

export function ProjectVisual({ slug }: { slug: string }) {
  const v = VISUALS[slug];
  if (!v) return null;
  return (
    <div className="pv" aria-hidden="true">
      <div className="pv-window">
        <div className="pv-bar"><span /><span /><span /><b>{v.url}</b></div>
        <div className="pv-body">{v.body}</div>
      </div>
      <span className="pv-label">Illustrative interface</span>
    </div>
  );
}
