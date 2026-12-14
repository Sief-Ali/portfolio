import { profile } from "@/content/profile";
import { SITE_URL } from "@/lib/site";

export const siteDescription =
  "I'm Sief Ali, a high school student ambitious about technology. I build projects across embedded systems, microcontroller firmware, backend development, and full-stack software.";

const personId = `${SITE_URL}/#person`;
const websiteId = `${SITE_URL}/#website`;
const homepageId = `${SITE_URL}/#webpage`;
const aboutPageId = `${SITE_URL}/about#profile`;

const personEntity = {
  "@type": "Person",
  "@id": personId,
  name: profile.name,
  alternateName: profile.githubUsername,
  url: `${SITE_URL}/`,
  image: new URL(profile.avatarUrl, SITE_URL).toString(),
  description: siteDescription,
  sameAs: [profile.githubUrl, profile.linkedInUrl],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cairo",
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
    "Robotics",
    "Backend development",
    "Node.js",
    "TypeScript",
    "React",
    "Next.js",
    "CMake",
    "Full-stack web development",
  ],
  affiliation: {
    "@type": "Organization",
    name: "Digital Egypt Cubs Initiative (DECI)",
  },
  award:
    "First Rank Nationwide Recognition — DECI Level 4 (Batch 3), Robotics & Embedded Systems",
  mainEntityOfPage: {
    "@id": aboutPageId,
  },
};

export const homepageStructuredData = {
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
      author: {
        "@id": personId,
      },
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
    },
    personEntity,
  ],
};

export const aboutProfileStructuredData = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": aboutPageId,
  url: `${SITE_URL}/about`,
  name: "About Sief Ali",
  description: profile.about.lead,
  inLanguage: "en",
  isPartOf: {
    "@id": websiteId,
  },
  mainEntity: personEntity,
};
