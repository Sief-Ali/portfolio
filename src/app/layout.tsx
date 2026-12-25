import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE_URL } from "@/lib/site";
import { siteDescription } from "@/lib/structured-data";
import "./globals.css";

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="dark scroll-smooth"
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
      </body>
    </html>
  );
}
