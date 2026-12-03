// Professional facts transcribed from the supplied full-stack résumé.
export const PROFILE = {
  positioning: "Full-stack engineer. Frontend, backend and AI.",
  started: "2023",
  education: {
    degree: "BSc Computer Science",
    institution: "Government College University, Lahore",
    period: "2020 — 2024",
  },
  languages: ["English · Professional", "Urdu · Native"],
  resume: "/resume/muhammad-uzair-resume.pdf",
  portrait: "/images/uzair-portrait.png",
  highlights: [
    { value: "35", suffix: "%", label: "Better application performance", detail: "Server components, routing & code splitting", company: "Folium AI" },
    { value: "40", suffix: "%", label: "Fewer redundant API calls", detail: "Server-state caching with RTK Query", company: "Folium AI" },
    { value: "30", suffix: "%", label: "Faster component development", detail: "A shared React & TypeScript UI library", company: "Folium AI" },
  ],
} as const;
