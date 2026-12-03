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

  const title = `${project.title}: ${project.category} Case Study`;
  const description = summarize(`${project.challenge} ${project.role} on ${project.techStack.slice(0, 3).join(", ")}.`);

  return {
    title,
    description,
    keywords: [
      project.title,
      project.category,
      ...project.techStack,
      "Muhammad Uzair Maqsood",
      "Uzair Maqsood",
      `${project.title} case study`,
      "Full-Stack Engineer Portfolio",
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
          url: "/opengraph-image",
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

  const url = `https://oxayr.vercel.app/projects/${slug}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: project.title,
      headline: `${project.title}: ${project.category} case study`,
      description: project.challenge,
      url,
      keywords: project.techStack.join(", "),
      creator: { "@id": "https://oxayr.vercel.app/#person" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://oxayr.vercel.app/" },
        { "@type": "ListItem", position: 2, name: "Work", item: "https://oxayr.vercel.app/#work" },
        { "@type": "ListItem", position: 3, name: project.title, item: url },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CaseStudyClient project={project} />
    </>
  );
}

/** Trim to a search-snippet length (about 155 chars) on a word boundary. */
function summarize(text: string, max = 155) {
  if (text.length <= max) return text;
  return `${text.slice(0, text.lastIndexOf(" ", max - 1))}…`;
}
