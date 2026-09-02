export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  period: string;
  current: boolean;
  description: string;
  impact: {
    metric: string;
    description: string;
  }[];
  technologies: string[];
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: "folium-ai",
    company: "Folium AI, Lahore",
    role: "Software Engineer",
    period: "Nov 2025 — Present",
    current: true,
    description:
      "Building production frontend features with React, Next.js, and TypeScript, and shared packages with Turborepo. Contributing to Django REST Framework APIs as a junior backend resource, alongside authentication with Amazon Cognito and Google SSO.",
    impact: [
      {
        metric: "35% faster",
        description: "Application performance via server components, dynamic routing & code splitting",
      },
      {
        metric: "40% reduction",
        description: "In redundant API calls using RTK Query caching",
      },
      {
        metric: "30% faster dev",
        description: "Speed across product modules with standardized shadcn/ui library",
      },
      {
        metric: "25% boost",
        description: "In onboarding success via Amazon Cognito & Google SSO",
      },
    ],
    technologies: ["React.js", "Next.js 16", "TypeScript", "Turborepo", "Django REST", "RTK Query", "shadcn/ui", "Cognito"],
  },
  {
    id: "786-media",
    company: "Seven Eight Six Media Group, Lahore",
    role: "Full Stack Developer",
    period: "Feb 2024 — Oct 2025",
    current: false,
    description:
      "Engineered SSR, SSG, and ISR web applications in Next.js and Vue 3. Developed cross-platform mobile screens using React Native. Optimized Core Web Vitals and executed technical sitemap SEO strategies.",
    impact: [
      {
        metric: "40% faster",
        description: "Page load times using SSR, SSG, and ISR rendering",
      },
      {
        metric: "+20 points",
        description: "Lighthouse performance score increase through lazy loading and code splitting",
      },
      {
        metric: "200% growth",
        description: "In indexed pages via dynamic sitemaps & structured data SEO",
      },
    ],
    technologies: ["Next.js", "Vue 3", "React Native", "Tailwind CSS", "Vuetify", "Pinia", "RESTful APIs"],
  },
  {
    id: "teqniqe",
    company: "Teqniqe Tech, Lahore",
    role: "Junior Software Engineer",
    period: "Jan 2023 — Jan 2024",
    current: false,
    description:
      "Built responsive, accessible UI components and layouts using Tailwind CSS and Bootstrap. Integrated RESTful APIs with RBAC and JWT authentication in Express.js and Django.",
    impact: [
      {
        metric: "15% gain",
        description: "In page load performance by refactoring legacy CSS & optimizing images",
      },
      {
        metric: "RBAC Auth",
        description: "Secure JWT user authentication middleware in Express.js & Django",
      },
    ],
    technologies: ["React", "JavaScript", "Tailwind CSS", "Bootstrap", "Express.js", "Django", "JWT", "RBAC"],
  },
];
