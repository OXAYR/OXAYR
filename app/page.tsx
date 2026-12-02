import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { World } from "@/components/world/world";
import { Projects } from "@/sections/projects";
import { About } from "@/sections/about";
import { Experience } from "@/sections/experience";
import { Skills } from "@/sections/skills";
import { Testimonials } from "@/sections/testimonials";
import { Contact } from "@/sections/contact";
import { Impact } from "@/sections/impact";
import { PageMotion } from "@/components/page-motion";

export const metadata: Metadata = {
  title: { absolute: "Uzair Maqsood — Thoughtful interfaces. Solid engineering." },
  description: "Muhammad Uzair Maqsood is a full-stack developer with deep frontend experience in React, Next.js, Vue, and React Native, and backend contributions in Django. Building production software since 2023. Open to remote opportunities.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Navigation />
      <PageMotion />
      <main id="main-content">
        <World />
        <Projects />
        <Impact />
        <About />
        <Experience />
        <Skills />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
