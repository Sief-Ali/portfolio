import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/projects",
    "/projects/madarek",
    "/about",
    "/experience",
    "/contact",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
  }));

  const projectRoutes = projects
    .filter((project) => project.slug !== "madarek")
    .map((project) => ({
      url: `${SITE_URL}/projects/${project.slug}`,
    }));

  return [...staticRoutes, ...projectRoutes];
}
