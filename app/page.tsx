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

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <Navigation />

      <Hero />

      {/* Divider */}
      <div className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <Projects />

      <div className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <Experience />

      <div className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <AIIdentity />

      <div className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <GitHubIntelligence />

      <div className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <Skills />

      <div className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <Philosophy />

      <div className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <Resume />

      <div className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <Testimonials />

      <div className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <Contact />

      <Footer />
    </main>
  );
}
