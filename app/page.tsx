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
import { SectionDivider } from "@/components/section-divider";
import { StarfieldWrapper } from "@/components/starfield-wrapper";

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
      {/* Persistent scroll-reactive starfield */}
      <StarfieldWrapper />

      <Navigation />

      <Hero />

      <SectionDivider />
      <Projects />

      <SectionDivider color="#a78bfa" />
      <Experience />

      <SectionDivider />
      <AIIdentity />

      <SectionDivider color="#a78bfa" />
      <GitHubIntelligence />

      <SectionDivider />
      <Skills />

      <SectionDivider color="#a78bfa" />
      <Philosophy />

      <SectionDivider />
      <Resume />

      <SectionDivider color="#a78bfa" />
      <Testimonials />

      <SectionDivider />
      <Contact />

      <Footer />
    </main>
  );
}
