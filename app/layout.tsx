import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { SITE_CONFIG } from "@/lib/constants";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#09090B",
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
  image: `${SITE_CONFIG.url}${SITE_CONFIG.ogImage}`,
  jobTitle: SITE_CONFIG.role,
  description: SITE_CONFIG.description,
  worksFor: {
    "@type": "Organization",
    name: SITE_CONFIG.company,
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Lahore",
    sameAs: "https://www.uol.edu.pk/",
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
    "Frontend Development",
    "Software Engineering",
    "Web Development",
    "Mobile App Development",
    "REST API Design",
    "GraphQL",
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
    <html lang="en" className="dark">
      <head>
        <link rel="canonical" href={SITE_CONFIG.url} />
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
        className={`${inter.variable} font-sans antialiased`}
      >
        {/* Animated gradient mesh background — GPU-accelerated CSS */}
        <div className="gradient-mesh" aria-hidden="true" />

        {children}
      </body>
    </html>
  );
}
