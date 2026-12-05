import type { Metadata } from "next";
import { Space_Grotesk, Manrope, DM_Mono } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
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

export const metadata: Metadata = {
  title: {
    default: "Sief Ali — Embedded Systems & Full-Stack Developer",
    template: "%s | Sief Ali",
  },
  description:
    "I build software across the stack, from microcontroller firmware and embedded systems to backend services and full-stack products.",
  keywords: [
    "Sief Ali",
    "Embedded Systems",
    "FreeRTOS",
    "ATmega32",
    "DECI",
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "Egypt",
    "Software Engineer",
    "Madarek",
  ],
  authors: [{ name: "Sief Ali", url: "https://github.com/Sief-Ali" }],
  creator: "Sief Ali",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sief.is-a.dev",
    title: "Sief Ali — Embedded Systems & Full-Stack Developer",
    description:
      "Engineering across firmware, backend systems, and thoughtful software products.",
    siteName: "Sief Ali Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sief Ali — Embedded Systems & Full-Stack Developer",
    description:
      "Engineering across firmware, backend systems, and thoughtful software products.",
  },
  robots: {
    index: true,
    follow: true,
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
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
