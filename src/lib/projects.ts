import { PROJECTS } from "@/content/projects";
import type { ProjectRecord } from "@/types/portfolio";

export function isValidExternalUrl(url?: string): url is string {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function getPublishedProjects(): ProjectRecord[] {
  return PROJECTS.filter((project) => project.published).sort(
    (a, b) => a.displayOrder - b.displayOrder,
  );
}

export function getFeaturedProject(): ProjectRecord | undefined {
  return getPublishedProjects().find((project) => project.featured);
}

export function getProjectBySlug(slug: string): ProjectRecord | undefined {
  return getPublishedProjects().find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: ProjectRecord | null;
  next: ProjectRecord | null;
} {
  const projects = getPublishedProjects();
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: index > 0 ? (projects[index - 1] ?? null) : null,
    next: index < projects.length - 1 ? (projects[index + 1] ?? null) : null,
  };
}
