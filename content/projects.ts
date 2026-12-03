export interface Project {
  slug: string;
  title: string;
  /** My role on the project, shown wherever a year used to be. */
  role: string;
  category: string;
  challenge: string;
  architecture: string;
  techStack: string[];
  highlights: string[];
  lessonsLearned?: string[];
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
}

// Real client work. Facts come from Uzair's own description of each project;
// FosterFerret's product details are from the Riverside County Office of Education's public page.
export const PROJECTS: Project[] = [
  {
    slug: "timechange",
    title: "TimeChange",
    role: "Full-stack · Current",
    category: "Events · AI",
    challenge:
      "An event management system with Emily, an AI assistant that builds an event for the organizer. Every event gets its own tenant and its own public website, hosted on a subdomain.",
    architecture:
      "Public event sites are built in Astro and served per tenant on subdomains. The admin panel is Nuxt with TypeScript, the backend is Ruby on Rails, and Emily runs on LangChain with a Claude Haiku model.",
    techStack: ["Nuxt", "TypeScript", "Astro", "Ruby on Rails", "LangChain", "Claude Haiku"],
    highlights: [
      "Working across the stack: the Nuxt admin panel, the Astro event sites and the Rails backend",
      "Integrating Emily, the AI assistant, through LangChain with a Claude Haiku model",
      "Multi-tenant by design: each event is its own tenant with its own site on a subdomain",
    ],
  },
  {
    slug: "billwell",
    title: "BillWell",
    role: "Frontend lead",
    category: "AI · Billing",
    challenge:
      "An AI-based platform that detects differences and discrepancies in billing.",
    architecture:
      "A Next.js and TypeScript frontend in a Turborepo monorepo, working with an AI pipeline built on LangChain that does the detection.",
    techStack: ["Next.js", "TypeScript", "LangChain", "Turborepo"],
    highlights: [
      "Led the project on the frontend side",
      "Built the interface that presents the billing differences the AI detects",
      "Next.js and TypeScript inside a Turborepo monorepo",
    ],
  },
  {
    slug: "foster-ferret",
    title: "FosterFerret",
    role: "Frontend developer",
    category: "Social impact",
    challenge:
      "A life-management system for foster youth aged 14 and up, run by the Riverside County Office of Education’s Foster Youth Success Initiative. Weekly confidential wellness check-ins alert caseworkers when a student may need support, and The Burrow lets youth use Ferret Funds to request school supplies and personal care items, delivered discreetly to their school.",
    architecture:
      "A Next.js and TypeScript web platform in a Turborepo monorepo, sharing packages with its sister product, Seed Funds.",
    techStack: ["Next.js", "TypeScript", "Turborepo"],
    highlights: [
      "Frontend development on the Next.js and TypeScript platform",
      "Worked in a Turborepo monorepo shared with the sister product, Seed Funds",
    ],
    liveUrl: "https://www.rcoe.us/about-us/superintendent/superintendents-initiatives/foster-youth-success-initiative/fosterferret/",
    liveLabel: "About the program",
  },
  {
    slug: "seed-funds",
    title: "Seed Funds",
    role: "Frontend developer · Current",
    category: "Social impact · Commerce",
    challenge:
      "A sister product to FosterFerret. Funds are assigned to a foster youth, who can then buy what they need from vendors that the team adds to the platform.",
    architecture:
      "Next.js and TypeScript in the same Turborepo monorepo as FosterFerret, reusing its shared packages.",
    techStack: ["Next.js", "TypeScript", "Turborepo"],
    highlights: [
      "Assigning funds to foster youth",
      "Vendor onboarding, so the team can add the vendors youth buy from",
      "Purchasing flow from vendor catalogs, built on shared monorepo packages",
    ],
  },
  {
    slug: "hrm-platform",
    title: "HRM Platform",
    role: "Project lead · Full-stack",
    category: "HR software",
    challenge:
      "A human resource management platform, taking inspiration from BambooHR, to bring a company’s people operations into one place.",
    architecture:
      "A monorepo with a Next.js and TypeScript frontend and a Django backend. I led the project and worked across both.",
    techStack: ["Next.js", "TypeScript", "Django", "Monorepo"],
    highlights: [
      "Led the project",
      "Full-stack work: the Next.js frontend and the Django backend",
      "Structured as a monorepo from the start",
    ],
  },
  {
    slug: "hijaz-world",
    title: "Hijaz World",
    role: "Frontend developer",
    category: "EdTech",
    challenge:
      "Build a comprehensive LMS platform supporting multi-tenant architecture, real-time lessons, ebook previews, and complex user management across student, instructor, and admin roles.",
    architecture:
      "Vue 3 frontend with Vuex state management, Django REST backend, multi-tenant plugin architecture with dynamic theming, modular component system for lessons, courses, and assessments.",
    techStack: ["Vue 3", "Vuex", "Django", "REST API", "Bootstrap", "SCSS"],
    highlights: [
      "Lazy-loaded lesson content reducing initial bundle by 45%",
      "Optimized ebook renderer with virtual scrolling",
      "Cached API responses for offline-capable course browsing",
    ],
    lessonsLearned: [
      "Multi-tenant architecture requires early investment in plugin systems",
      "Component library pays dividends across 50+ views",
      "State management patterns must account for role-based data isolation",
    ],
  },
  {
    slug: "nhs-dashboard",
    title: "NHS Dashboard",
    role: "Frontend developer",
    category: "Healthcare",
    challenge:
      "Design a clinical analytics dashboard for NHS healthcare providers to visualize patient data, track KPIs, and generate compliance reports with strict data privacy requirements.",
    architecture:
      "Next.js with server-side rendering, Chart.js for interactive clinical visualizations, role-based access control, and audit logging.",
    techStack: ["Next.js", "React", "TypeScript", "Chart.js", "TailwindCSS"],
    highlights: [
      "Server-side data aggregation reducing client computation by 60%",
      "Incremental static regeneration for cacheable report pages",
      "Virtualized tables handling 10,000+ patient records",
    ],
    lessonsLearned: [
      "Healthcare UX demands extreme clarity over aesthetics",
      "Audit trails are not optional — build them from day one",
      "Accessibility compliance is non-negotiable in medical software",
    ],
  },
];
