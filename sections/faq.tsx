import { SITE_CONFIG } from "@/lib/constants";
import { Kinetic } from "@/components/kinetic";

// Plain-text answers so the structured data below and the visible page say exactly the same thing.
const FAQ = [
  {
    q: "Is Uzair Maqsood available for remote work?",
    a: "Yes. I’m based in Lahore, Pakistan (UTC+5) and open to remote full-stack and software engineering roles. My working hours overlap with European and US East Coast teams.",
  },
  {
    q: "What does he specialise in?",
    a: "Full-stack product work. Frontends in React, Next.js, Vue 3, Nuxt and TypeScript (plus React Native for mobile), backends in Django, Ruby on Rails and Node.js, and AI features with LangChain, usually inside Turborepo monorepos.",
  },
  {
    q: "Has he built AI products?",
    a: "Yes. I led the frontend of BillWell, which uses LangChain to detect billing differences, and I work full-stack on TimeChange, where an AI assistant built on LangChain and Claude Haiku creates events and their websites.",
  },
  {
    q: "Can he lead a project, or just take tickets?",
    a: "Both, happily. I led the frontend on BillWell and led the HRM platform build across a Next.js frontend and a Django backend. I also take tickets, and close them.",
  },
  {
    q: "How fast can he get up to speed?",
    a: "Since 2023 I’ve moved between React, Vue, Nuxt, Astro, Django and Rails across three teams, so new codebases don’t scare me. Give me the repo and a coffee.",
  },
  {
    q: "How do I hire him?",
    a: `Email ${SITE_CONFIG.email} or message me on LinkedIn. The résumé is one click away at the top of the page.`,
  },
];

export function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  return (
    <section id="faq" className="sw-sheet sw-sheet--paper sw-enter" aria-labelledby="faq-heading">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="sw-head">
        <Kinetic id="faq-heading" text={"Questions\nrecruiters ask."} />
        <p>Answered before you have to schedule a call about scheduling a call.</p>
      </div>
      <div className="sw-faq">
        {FAQ.map(({ q, a }, i) => (
          <details key={q} open={i === 0}>
            <summary><h3>{q}</h3><span className="sw-job-sign" aria-hidden="true" /></summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
