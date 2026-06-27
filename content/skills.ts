export interface SkillCategory {
  id: string;
  label: string;
  color: string;
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    color: "#22d3ee",
    skills: [
      "React.js",
      "Next.js",
      "Vue 3",
      "TypeScript",
      "JavaScript ES6+",
      "React Native",
      "Redux",
      "RTK Query",
      "Pinia",
      "Vuex",
    ],
  },
  {
    id: "backend",
    label: "Backend",
    color: "#a78bfa",
    skills: [
      "Django",
      "Django REST",
      "Python",
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "GraphQL",
      "PostgreSQL",
      "MongoDB",
    ],
  },
  {
    id: "ai",
    label: "AI & Tools",
    color: "#34d399",
    skills: [
      "GitHub Copilot",
      "Claude AI",
      "ChatGPT",
      "Prompt Engineering",
      "AI Workflows",
    ],
  },
  {
    id: "styling",
    label: "Styling & UI",
    color: "#f472b6",
    skills: [
      "Tailwind CSS",
      "shadcn/ui",
      "Bootstrap",
      "Vuetify",
      "Responsive Design",
      "CSS3 / SCSS",
    ],
  },
  {
    id: "devops",
    label: "Build & DevOps",
    color: "#fb923c",
    skills: [
      "Turborepo",
      "Docker",
      "Vite",
      "Webpack",
      "GitHub Actions",
      "CI/CD",
      "Git",
    ],
  },
  {
    id: "architecture",
    label: "Rendering & Security",
    color: "#fbbf24",
    skills: [
      "SSR / SSG / ISR",
      "Core Web Vitals",
      "Lighthouse",
      "Amazon Cognito",
      "Google SSO",
      "JWT / OAuth2",
      "RBAC",
    ],
  },
];
