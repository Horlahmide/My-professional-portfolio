import { describe, expect, it } from "vitest";
import {
  getAdjacentProjects,
  getFeaturedProject,
  getProjectBySlug,
  getPublishedProjects,
  isValidExternalUrl,
} from "@/lib/projects";

describe("projects library helpers", () => {
  it("returns published projects sorted by displayOrder", () => {
    const projects = getPublishedProjects();
    expect(projects.length).toBeGreaterThan(0);
    for (let i = 1; i < projects.length; i++) {
      expect(projects[i]!.displayOrder).toBeGreaterThanOrEqual(
        projects[i - 1]!.displayOrder,
      );
    }
  });

  it("finds the featured project and resolves by slug", () => {
    const featured = getFeaturedProject();
    expect(featured).toBeDefined();
    expect(featured?.featured).toBe(true);

    const bySlug = getProjectBySlug(featured!.slug);
    expect(bySlug?.slug).toBe(featured!.slug);
    expect(getProjectBySlug("non-existent-slug")).toBeUndefined();
  });

  it("returns correct adjacent projects at boundaries and middle", () => {
    const projects = getPublishedProjects();
    const first = getAdjacentProjects(projects[0]!.slug);
    expect(first.previous).toBeNull();
    expect(first.next?.slug).toBe(projects[1]?.slug ?? null);

    const last = getAdjacentProjects(projects[projects.length - 1]!.slug);
    expect(last.next).toBeNull();
    expect(last.previous?.slug).toBe(projects[projects.length - 2]?.slug ?? null);

    const missing = getAdjacentProjects("unknown");
    expect(missing).toEqual({ previous: null, next: null });
  });

  it("validates external URLs and blocks unsafe protocols", () => {
    expect(isValidExternalUrl("https://pharmacore-demo.vercel.app/")).toBe(true);
    expect(isValidExternalUrl("http://localhost:3000")).toBe(true);
    expect(isValidExternalUrl("javascript:alert(1)")).toBe(false);
    expect(isValidExternalUrl("data:text/html,hi")).toBe(false);
    expect(isValidExternalUrl("not a url")).toBe(false);
    expect(isValidExternalUrl(undefined)).toBe(false);
  });
});