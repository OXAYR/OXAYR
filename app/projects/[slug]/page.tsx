import { notFound } from "next/navigation";
import { PROJECTS } from "@/content/projects";
import { CaseStudyClient } from "./case-study-client";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};

  const title = `${project.title} — Case Study by Muhammad Uzair Maqsood`;
  const description = `${project.category} project: ${project.challenge.slice(0, 155)}`;

  return {
    title,
    description,
    keywords: [
      project.title,
      project.category,
      ...project.techStack,
      "Muhammad Uzair Maqsood",
      "Case Study",
      "Portfolio",
    ],
    alternates: {
      canonical: `https://oxayr.vercel.app/projects/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://oxayr.vercel.app/projects/${slug}`,
      type: "article",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return <CaseStudyClient project={project} />;
}
