"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { ProjectPreviewMedia } from "@/components/projects/ProjectPreviewMedia";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { GlassAnchor, GlassLink } from "@/components/ui/GlassButton";
import { isValidExternalUrl } from "@/lib/projects";
import type { ProjectRecord } from "@/types/portfolio";

interface CaseStudyViewProps {
  project: ProjectRecord;
  previous: ProjectRecord | null;
  next: ProjectRecord | null;
}

type CaseStudyTab = "overview" | "engineering" | "stack";

export function CaseStudyView({ project, previous, next }: CaseStudyViewProps) {
  const [activeTab, setActiveTab] = useState<CaseStudyTab>("overview");
  const hasContributions = Boolean(
    project.individualContributions && project.individualContributions.length > 0,
  );

  const tabs: { id: CaseStudyTab; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "engineering", label: "Engineering" },
    {
      id: "stack",
      label: hasContributions ? "Stack & Role" : "Tech Stack",
    },
  ];

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = tabs.findIndex((t) => t.id === activeTab);
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const nextTab = tabs[(currentIndex + 1) % tabs.length];
      if (nextTab) setActiveTab(nextTab.id);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prevTab = tabs[(currentIndex - 1 + tabs.length) % tabs.length];
      if (prevTab) setActiveTab(prevTab.id);
    }
  };

  return (
    <article className="mx-auto flex min-h-0 w-full max-w-5xl flex-1 flex-col justify-center gap-4">
      {/* Top Return & Title Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <GlassLink href="/projects" variant="secondary" size="sm">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Projects</span>
          </GlassLink>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                {project.title}
              </h1>
              <span className="glass-pill rounded-full px-2.5 py-0.5 font-mono text-[11px] text-accent">
                {project.category}
              </span>
            </div>
            <p className="font-mono text-xs text-muted">{project.subtitle}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isValidExternalUrl(project.livePreview) && (
            <GlassAnchor
              href={project.livePreview}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="sm"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </GlassAnchor>
          )}
          {isValidExternalUrl(project.githubUrl) && (
            <GlassAnchor
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="sm"
            >
              <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Source</span>
            </GlassAnchor>
          )}
        </div>
      </div>

      {/* Zero-Scroll Glassmorphic Detail Stage */}
      <div className="glass-panel grid grid-cols-1 items-start gap-5 rounded-3xl p-4 sm:p-6 lg:grid-cols-12 lg:gap-6">
        {/* Left: Real Screenshot */}
        <div className="space-y-3 lg:col-span-5">
          <ProjectPreviewMedia
            title={project.title}
            domain={project.domain}
            media={project.media}
            priority
            aspectClassName="aspect-[21/10]"
          />

          <ul className="flex flex-wrap gap-1.5">
            {project.technologiesUsed.map((tech) => (
              <li
                key={tech}
                className="glass-pill rounded-full px-2.5 py-0.5 font-mono text-[11px] text-ink"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Tabbed Technical Breakdown */}
        <div className="flex flex-col gap-4 lg:col-span-7">
          <div
            role="tablist"
            aria-label="Case study sections"
            onKeyDown={handleTabKeyDown}
            className="glass-tablist inline-flex flex-wrap items-center gap-1 self-start rounded-full p-1"
          >
            {tabs.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`case-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`case-panel-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-10 cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium sm:min-h-0 sm:px-3.5 ${
                    selected
                      ? "glass-tab-active font-semibold"
                      : "glass-tab"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            id={`case-panel-${activeTab}`}
            role="tabpanel"
            aria-labelledby={`case-tab-${activeTab}`}
            className="min-h-[220px] space-y-3.5"
          >
            {activeTab === "overview" && (
              <>
                <div className="space-y-1">
                  <h2 className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    Problem &amp; Context
                  </h2>
                  <p className="text-xs leading-relaxed text-body sm:text-sm">
                    {project.problem}
                  </p>
                </div>

                <div className="space-y-1">
                  <h2 className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    Solution
                  </h2>
                  <p className="text-xs leading-relaxed text-body sm:text-sm">
                    {project.solution}
                  </p>
                </div>
              </>
            )}

            {activeTab === "engineering" && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <h2 className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    Key Features
                  </h2>
                  <ul className="space-y-1.5 text-xs text-body">
                    {project.keyFeatures.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h2 className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    Engineering Decisions
                  </h2>
                  <ul className="space-y-1.5 text-xs leading-relaxed text-body">
                    {project.engineeringDecisions.map((decision) => (
                      <li key={decision} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink/60"
                          aria-hidden="true"
                        />
                        <span>{decision}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === "stack" && (
              <div className="space-y-3.5">
                {hasContributions && project.individualContributions && (
                  <div className="space-y-1.5">
                    <h2 className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      My Individual Contributions (Collaborative Project)
                    </h2>
                    <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      {project.individualContributions.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-1.5 text-xs text-ink"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="space-y-2">
                  <h2 className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    Technology Stack &amp; Roles
                  </h2>
                  <div
                    className={`grid grid-cols-1 gap-2.5 ${
                      project.stackRoles.length === 2
                        ? "sm:grid-cols-2"
                        : "sm:grid-cols-3"
                    }`}
                  >
                    {project.stackRoles.map((item) => (
                      <div
                        key={item.name}
                        className="glass-subcard rounded-2xl p-3.5"
                      >
                        <p className="font-mono text-[11px] font-semibold text-ink">
                          {item.name}
                        </p>
                        <p className="mt-1 text-[11px] leading-snug text-body">
                          {item.role}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Case Study Navigation */}
      <nav
        aria-label="Project navigation"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        {previous ? (
          <GlassLink href={`/projects/${previous.slug}`} variant="secondary" size="sm">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Prev: {previous.title}</span>
          </GlassLink>
        ) : (
          <span />
        )}

        {next ? (
          <GlassLink href={`/projects/${next.slug}`} variant="secondary" size="sm">
            <span>Next: {next.title}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </GlassLink>
        ) : (
          <GlassLink href="/contact" variant="primary" size="sm">
            <span>Discuss a Project</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </GlassLink>
        )}
      </nav>
    </article>
  );
}
