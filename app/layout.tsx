import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SITE_CONFIG } from "@/lib/constants";
import { PROFILE } from "@/content/profile";
import "lenis/dist/lenis.css";
import "./globals.css";

const archivo = localFont({
  src: "../public/fonts/archivo/archivo-latin.woff2",
  weight: "100 900",
  variable: "--font-archivo",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#f3f2ee",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: SITE_CONFIG.title,
    template: `%s — ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  metadataBase: new URL(SITE_CONFIG.url),
  keywords: SITE_CONFIG.keywords,
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.url }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} — ${SITE_CONFIG.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: [SITE_CONFIG.ogImage],
    creator: "@uzairmaqsood",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "0NO9g6PFEY__59E7pBXovG4bRTqNw4gpC2-qadn18es",
  },
  category: "technology",
};

// JSON-LD Person structured data — helps Google display rich results
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_CONFIG.url}/#person`,
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.url,
  image: `${SITE_CONFIG.url}${PROFILE.portrait}`,
  jobTitle: SITE_CONFIG.role,
  description: SITE_CONFIG.description,
  worksFor: {
    "@type": "Organization",
    name: SITE_CONFIG.company,
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: PROFILE.education.institution,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lahore",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  knowsAbout: [
    "React.js",
    "Next.js",
    "Vue.js",
    "TypeScript",
    "JavaScript",
    "React Native",
    "Django",
    "Python",
    "Node.js",
    "Full-Stack Development",
    "Backend Development",
    "Frontend Development",
    "Express.js",
    "PostgreSQL",
    "MongoDB",
    "Software Engineering",
    "Web Development",
    "Mobile App Development",
    "REST API Design",
    "GraphQL",
    "Nuxt",
    "Astro",
    "Ruby on Rails",
    "LangChain",
    "Turborepo",
    "Three.js",
    "React Three Fiber",
    "Web Accessibility",
    "Core Web Vitals",
  ],
  sameAs: [SITE_CONFIG.github, SITE_CONFIG.linkedin],
};

// JSON-LD WebSite schema — can trigger sitelinks search box in Google
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_CONFIG.url}/#website`,
  url: SITE_CONFIG.url,
  name: SITE_CONFIG.name,
  description: SITE_CONFIG.description,
  author: { "@id": `${SITE_CONFIG.url}/#person` },
};

// JSON-LD ProfilePage — signals this is a person's portfolio
const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_CONFIG.url}/#profilepage`,
  url: SITE_CONFIG.url,
  name: SITE_CONFIG.title,
  mainEntity: { "@id": `${SITE_CONFIG.url}/#person` },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              personJsonLd,
              websiteJsonLd,
              profilePageJsonLd,
            ]),
          }}
        />
      </head>
      <body
        className={archivo.variable}
      >
        {children}
      </body>
    </html>
  );
}
