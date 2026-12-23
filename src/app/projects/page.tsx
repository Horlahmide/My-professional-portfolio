import type { Metadata } from "next";
import { ProjectsShowcase } from "@/components/projects/ProjectsShowcase";
import { getPublishedProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected full-stack software projects built by Ayoola Samuel, including PharmaCore, UniSpend, and LumenVault.",
};

export default function ProjectsPage() {
  const projects = getPublishedProjects();
  return <ProjectsShowcase projects={projects} />;
}
