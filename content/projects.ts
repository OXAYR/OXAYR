export interface Project {
  slug: string;
  title: string;
  year: string;
  category: string;
  challenge: string;
  architecture: string;
  techStack: string[];
  performanceWins: string[];
  lessonsLearned: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export const PROJECTS: Project[] = [
  {
    slug: "hijaz-world",
    title: "Hijaz World",
    year: "2024",
    category: "EdTech",
    challenge:
      "Build a comprehensive LMS platform supporting multi-tenant architecture, real-time lessons, ebook previews, and complex user management across student, instructor, and admin roles.",
    architecture:
      "Vue 3 frontend with Vuex state management, Django REST backend, multi-tenant plugin architecture with dynamic theming, modular component system for lessons, courses, and assessments.",
    techStack: ["Vue 3", "Vuex", "Django", "REST API", "Bootstrap", "SCSS"],
    performanceWins: [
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
    year: "2024",
    category: "Healthcare",
    challenge:
      "Design a clinical analytics dashboard for NHS healthcare providers to visualize patient data, track KPIs, and generate compliance reports with strict data privacy requirements.",
    architecture:
      "Next.js with server-side rendering for HIPAA-aligned data handling, Chart.js for interactive visualizations, role-based access control, and audit logging.",
    techStack: ["Next.js", "React", "TypeScript", "Chart.js", "TailwindCSS"],
    performanceWins: [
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
  {
    slug: "fintech-chat",
    title: "Fintech Chat App",
    year: "2024",
    category: "Fintech",
    challenge:
      "Build a real-time messaging platform for financial advisors and clients with end-to-end encryption, file sharing, and compliance archiving.",
    architecture:
      "React frontend with WebSocket-based real-time messaging, Node.js backend, message queue for reliability, and encrypted storage layer.",
    techStack: ["React", "Node.js", "WebSockets", "TypeScript", "MongoDB"],
    performanceWins: [
      "Sub-100ms message delivery with optimistic UI updates",
      "Message pagination reducing memory usage by 70%",
      "Connection pooling handling 500+ concurrent users",
    ],
    lessonsLearned: [
      "WebSocket reconnection logic is harder than the initial connection",
      "Optimistic UI is essential for chat — users expect instant feedback",
      "Compliance requirements shape architecture more than features do",
    ],
  },
  {
    slug: "budget-prediction",
    title: "Budget Prediction",
    year: "2023",
    category: "AI / Finance",
    challenge:
      "Create an AI-powered budget forecasting tool that analyzes spending patterns and predicts future expenses with actionable recommendations.",
    architecture:
      "React dashboard consuming a Django ML backend, scikit-learn models for time-series prediction, RESTful API with versioning, D3.js for forecast visualizations.",
    techStack: ["React", "Django", "Python", "scikit-learn", "D3.js"],
    performanceWins: [
      "Model inference under 200ms for real-time predictions",
      "Cached prediction results for repeated queries",
      "Progressive data loading for large transaction histories",
    ],
    lessonsLearned: [
      "ML model accuracy matters less than UX clarity of predictions",
      "Users trust AI more when you show the reasoning behind outputs",
      "API versioning is critical when models evolve independently",
    ],
  },
  {
    slug: "movie-platform",
    title: "Movie Platform",
    year: "2023",
    category: "Entertainment",
    challenge:
      "Build a movie discovery and streaming platform with search, recommendations, watchlists, and responsive video playback.",
    architecture:
      "Next.js with TMDB API integration, server-side rendering for SEO, client-side search with debouncing, and adaptive video streaming.",
    techStack: ["Next.js", "React", "TMDB API", "TailwindCSS", "TypeScript"],
    performanceWins: [
      "ISR for movie pages achieving sub-second TTFB",
      "Image optimization reducing bandwidth by 50%",
      "Search debouncing cutting API calls by 75%",
    ],
    lessonsLearned: [
      "Third-party API rate limits require aggressive caching strategies",
      "Image-heavy UIs need systematic lazy loading and blur placeholders",
      "SSR + client hydration for search creates the best UX balance",
    ],
  },
  {
    slug: "car-rental",
    title: "Prestige Transport",
    year: "2025",
    category: "Automotive",
    challenge:
      "Design a premium chauffeur and car rental booking platform with real-time availability, pricing calculations, and multi-step booking flows.",
    architecture:
      "Next.js with app router, server actions for booking mutations, Vercel deployment with edge functions, responsive design system.",
    techStack: ["Next.js", "React", "JavaScript", "Vercel", "TailwindCSS"],
    performanceWins: [
      "Edge-optimized server actions for booking mutations",
      "Static generation for vehicle catalog pages",
      "Form state management reducing re-renders by 60%",
    ],
    lessonsLearned: [
      "Multi-step forms need persistent state across navigation",
      "Pricing calculators require server validation — never trust the client",
      "Premium brands demand premium loading experiences, not spinners",
    ],
    liveUrl: "https://chaffeur-service-nextjs.vercel.app",
    githubUrl: "https://github.com/OXAYR/prestige-transport-limited",
  },
];
