import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Space_Grotesk, Manrope, DM_Mono } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE_URL } from "@/lib/site";
import { profile } from "@/content/profile";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const dmMono = DM_Mono({
  variable: "--font-technical",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const siteDescription =
  "I'm Sief Ali, a high school student ambitious about technology. I build projects across embedded systems, microcontroller firmware, backend development, and full-stack software.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sief Ali — Student Developer | Embedded Systems & Software",
    template: "%s | Sief Ali",
  },
  description: siteDescription,
  applicationName: "Sief Ali Portfolio",
  keywords: [
    "Sief Ali",
    "Student Developer",
    "Embedded Systems",
    "Embedded C",
    "ATmega32",
    "ESP32",
    "FreeRTOS",
    "Robotics",
    "Backend Development",
    "Full-Stack Development",
    "Next.js",
    "TypeScript",
    "DECI",
    "Egypt",
    "Madarek",
  ],
  authors: [{ name: "Sief Ali", url: "https://github.com/Sief-Ali" }],
  creator: "Sief Ali",
  publisher: "Sief Ali",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    title: "Sief Ali — From Microcontrollers to Software Products",
    description: siteDescription,
    siteName: "Sief Ali Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sief Ali — From Microcontrollers to Software Products",
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const personId = `${SITE_URL}/#person`;
const websiteId = `${SITE_URL}/#website`;
const homepageId = `${SITE_URL}/#webpage`;

const structuredDataSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: "Sief Ali",
      alternateName: "Sief Ali Portfolio",
      url: `${SITE_URL}/`,
      description: siteDescription,
      inLanguage: "en",
      publisher: {
        "@id": personId,
      },
    },
    {
      "@type": "WebPage",
      "@id": homepageId,
      url: `${SITE_URL}/`,
      name: "Sief Ali — From Microcontrollers to Software Products",
      description: siteDescription,
      inLanguage: "en",
      isPartOf: {
        "@id": websiteId,
      },
      about: {
        "@id": personId,
      },
      mainEntity: {
        "@id": personId,
      },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: profile.name,
      url: `${SITE_URL}/`,
      image: new URL(profile.avatarUrl, SITE_URL).toString(),
      description: siteDescription,
      sameAs: [profile.githubUrl, profile.linkedInUrl],
      address: {
        "@type": "PostalAddress",
        addressCountry: {
          "@type": "Country",
          name: "Egypt",
        },
      },
      knowsAbout: [
        "Embedded systems",
        "Microcontroller firmware",
        "Embedded C",
        "ATmega32",
        "ESP32",
        "FreeRTOS",
        "MicroPython",
        "Robotics",
        "Backend development",
        "Node.js",
        "TypeScript",
        "React",
        "Next.js",
        "Full-stack web development",
      ],
      affiliation: {
        "@type": "Organization",
        name: "Digital Egypt Cubs Initiative (DECI)",
      },
      award:
        "First Rank Nationwide Recognition — DECI Level 4 (Batch 3), Robotics & Embedded Systems",
      mainEntityOfPage: {
        "@id": homepageId,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark scroll-smooth ${spaceGrotesk.variable} ${manrope.variable} ${dmMono.variable}`}
    >
      <body className="antialiased min-h-screen flex flex-col bg-zinc-950 text-zinc-100 selection:bg-emerald-500/20 selection:text-emerald-300">
        <a
          href="#main-content"
          className="skip-link"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredDataSchema) }}
        />
      </body>
    </html>
  );
}
