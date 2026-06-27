import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Hero } from "@/sections/hero";
import { AIIdentity } from "@/sections/ai-identity";
import { Experience } from "@/sections/experience";
import { GitHubIntelligence } from "@/sections/github-intelligence";
import { Projects } from "@/sections/projects";
import { Skills } from "@/sections/skills";
import { Philosophy } from "@/sections/philosophy";
import { Resume } from "@/sections/resume";
import { Testimonials } from "@/sections/testimonials";
import { Contact } from "@/sections/contact";

export const metadata: Metadata = {
  title: "Muhammad Uzair Maqsood — Frontend Developer & Software Engineer",
  description:
    "Portfolio of Muhammad Uzair Maqsood, a Software Engineer at Folium AI with 3+ years building production-grade web apps using React, Next.js, Vue 3, TypeScript, React Native, and Django. Based in Lahore, Pakistan.",
  alternates: {
    canonical: "https://oxayr.vercel.app",
  },
};

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <Navigation />

      <Hero />

      {/* Divider */}
      <div
        className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"
        role="separator"
        aria-hidden="true"
      />

      <Projects />

      <div
        className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"
        role="separator"
        aria-hidden="true"
      />

      <Experience />

      <div
        className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"
        role="separator"
        aria-hidden="true"
      />

      <AIIdentity />

      <div
        className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"
        role="separator"
        aria-hidden="true"
      />

      <GitHubIntelligence />

      <div
        className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"
        role="separator"
        aria-hidden="true"
      />

      <Skills />

      <div
        className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"
        role="separator"
        aria-hidden="true"
      />

      <Philosophy />

      <div
        className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"
        role="separator"
        aria-hidden="true"
      />

      <Resume />

      <div
        className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"
        role="separator"
        aria-hidden="true"
      />

      <Testimonials />

      <div
        className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"
        role="separator"
        aria-hidden="true"
      />

      <Contact />

      <Footer />
    </main>
  );
}
