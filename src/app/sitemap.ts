import type { MetadataRoute } from "next";
import { getPublishedProjects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, lastModified: now, priority: 1.0 },
    { url: `${siteUrl}/projects`, lastModified: now, priority: 0.9 },
    { url: `${siteUrl}/about`, lastModified: now, priority: 0.8 },
    { url: `${siteUrl}/contact`, lastModified: now, priority: 0.8 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = getPublishedProjects().map(
    (project) => ({
      url: `${siteUrl}/projects/${project.slug}`,
      lastModified: now,
      priority: 0.75,
    }),
  );

  return [...staticRoutes, ...projectRoutes];
}
