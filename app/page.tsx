import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { World } from "@/components/world/world";
import { Projects } from "@/sections/projects";
import { About } from "@/sections/about";
import { Experience } from "@/sections/experience";
import { Skills } from "@/sections/skills";
import { Testimonials } from "@/sections/testimonials";
import { Contact } from "@/sections/contact";
import { Faq } from "@/sections/faq";
import { Impact } from "@/sections/impact";
import { PageMotion } from "@/components/page-motion";

export const metadata: Metadata = {
  title: { absolute: SITE_CONFIG.title },
  description: SITE_CONFIG.description,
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
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
