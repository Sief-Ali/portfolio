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

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: SITE_URL,
  image: new URL(profile.avatarUrl, SITE_URL).toString(),
  description: siteDescription,
  sameAs: [profile.githubUrl, profile.linkedInUrl],
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
  },
  knowsAbout: [
    "Embedded systems",
    "Microcontroller firmware",
    "Embedded C",
    "Robotics",
    "Backend development",
    "Full-stack web development",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Sief Ali Portfolio",
  url: SITE_URL,
  description: siteDescription,
  author: {
    "@type": "Person",
    name: profile.name,
    url: SITE_URL,
  },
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </body>
    </html>
  );
}
