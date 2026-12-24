"use client";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
} from "lucide-react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ProjectPreviewMedia } from "@/components/projects/ProjectPreviewMedia";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { GlassAnchor, GlassButton, GlassLink } from "@/components/ui/GlassButton";
import { isValidExternalUrl } from "@/lib/projects";
import type { ProjectRecord } from "@/types/portfolio";

interface ProjectsShowcaseProps {
  projects: readonly ProjectRecord[];
}

const AUTO_ADVANCE_MS = 6500;

export function ProjectsShowcase({ projects }: ProjectsShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isPausedByInteraction, setIsPausedByInteraction] = useState(false);

  const total = projects.length;
  const activeProject = projects[activeIndex];

  const goTo = useCallback(
    (nextIndex: number, manual = false) => {
      if (total === 0) return;
      setActiveIndex((nextIndex + total) % total);
      if (manual) {
        setIsAutoPlaying(false);
      }
    },
    [total],
  );

  const handlePrev = useCallback(() => {
    goTo(activeIndex - 1, true);
  }, [activeIndex, goTo]);

  const handleNext = useCallback(() => {
    goTo(activeIndex + 1, true);
  }, [activeIndex, goTo]);

  // Auto-advance every 6.5s when enabled and not hovered/focused/reduced-motion
  useEffect(() => {
    if (
      total <= 1 ||
      !isAutoPlaying ||
      isPausedByInteraction ||
      prefersReducedMotion
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % total);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [total, isAutoPlaying, isPausedByInteraction, prefersReducedMotion]);

  // Keyboard Left/Right navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handlePrev, handleNext]);

  if (!activeProject) {
    return null;
  }

  const counterLabel = `${String(activeIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  const isActivelyTimerRunning =
    isAutoPlaying && !isPausedByInteraction && !prefersReducedMotion && total > 1;

  return (
    <section
      aria-label="Selected Projects"
      onMouseEnter={() => setIsPausedByInteraction(true)}
      onMouseLeave={() => setIsPausedByInteraction(false)}
      onFocusCapture={() => setIsPausedByInteraction(true)}
      onBlurCapture={() => setIsPausedByInteraction(false)}
      className="mx-auto flex min-h-0 w-full max-w-5xl flex-1 flex-col justify-center gap-4"
    >
      {/* Compact Header Row */}
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Selected Work
          </p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Practical Systems Built
          </h1>
        </div>
        <span className="glass-pill rounded-full px-3 py-1 font-mono text-xs font-medium text-ink">
          {counterLabel}
        </span>
      </div>

      {/* Zero-Scroll Glassmorphic Editorial Stage */}
      <div className="glass-panel relative overflow-hidden rounded-3xl p-4 sm:p-6 lg:flex lg:min-h-[340px] lg:items-center">
        <AnimatePresence mode="wait">
          <m.div
            key={activeProject.slug}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="grid w-full grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-7"
          >
            {/* Left: Real Screenshot inside Glass Inner Frame */}
            <div className="lg:col-span-6">
              <Link
                href={`/projects/${activeProject.slug}`}
                aria-label={`Open ${activeProject.title} case study`}
                className="group block focus-visible:rounded-2xl"
              >
                <ProjectPreviewMedia
                  title={activeProject.title}
                  domain={activeProject.domain}
                  media={activeProject.media}
                  priority={activeIndex === 0}
                  aspectClassName="aspect-[21/10]"
                />
              </Link>
            </div>

            {/* Right: Project Narrative, Stack & Unified Glass CTAs */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="glass-pill rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                    {activeProject.featured
                      ? `Featured · ${activeProject.category}`
                      : activeProject.category}
                  </span>
                  <span className="font-mono text-[11px] text-muted">
                    {activeProject.domain}
                  </span>
                </div>

                <div>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    {activeProject.title}
                  </h2>
                  <p className="mt-0.5 font-mono text-xs text-muted">
                    {activeProject.subtitle}
                  </p>
                </div>

                <p className="text-xs leading-relaxed text-body sm:text-sm">
                  {activeProject.shortDescription}
                </p>

                <ul className="flex flex-wrap content-start gap-1.5 pt-0.5 lg:min-h-[52px]">
                  {activeProject.technologiesUsed.map((tech) => (
                    <li
                      key={tech}
                      className="glass-pill rounded-full px-2.5 py-0.5 font-mono text-[11px] text-ink"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Consistent Glassmorphism Action Buttons */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <GlassLink
                  href={`/projects/${activeProject.slug}`}
                  variant="primary"
                  size="sm"
                >
                  <span>Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </GlassLink>

                {isValidExternalUrl(activeProject.livePreview) && (
                  <GlassAnchor
                    href={activeProject.livePreview}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="sm"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </GlassAnchor>
                )}

                {isValidExternalUrl(activeProject.githubUrl) && (
                  <GlassAnchor
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${activeProject.title} GitHub repository (opens in new tab)`}
                    variant="secondary"
                    size="sm"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                  </GlassAnchor>
                )}
              </div>
            </div>
          </m.div>
        </AnimatePresence>

        {/* Subtle Auto-Advance Progress Line */}
        {isActivelyTimerRunning && (
          <m.div
            key={`progress-${activeIndex}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: "linear" }}
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent/65"
          />
        )}
      </div>

      {/* Scalable Carousel Controls (Prev/Next + Direct Project Pills + Pause/Play) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Choose project"
          className="glass-tablist inline-flex flex-wrap items-center gap-1 rounded-full p-1"
        >
          {projects.map((project, index) => {
            const selected = index === activeIndex;
            return (
              <button
                key={project.slug}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => goTo(index, true)}
                className={`min-h-10 cursor-pointer rounded-full px-3 py-1.5 font-mono text-xs sm:min-h-0 ${
                  selected
                    ? "glass-tab-active font-semibold"
                    : "glass-tab"
                }`}
              >
                <span className="opacity-75">
                  {String(index + 1).padStart(2, "0")}
                </span>{" "}
                <span className="hidden sm:inline">{project.title}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          {total > 1 && !prefersReducedMotion && (
            <GlassButton
              variant="icon"
              size="sm"
              onClick={() => setIsAutoPlaying((playing) => !playing)}
              aria-label={isAutoPlaying ? "Pause auto-advance" : "Play auto-advance"}
              title={isAutoPlaying ? "Pause auto-advance" : "Resume auto-advance"}
            >
              {isAutoPlaying ? (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </GlassButton>
          )}

          <GlassButton
            variant="icon"
            size="sm"
            onClick={handlePrev}
            aria-label="Previous project"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </GlassButton>

          <GlassButton
            variant="icon"
            size="sm"
            onClick={handleNext}
            aria-label="Next project"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </GlassButton>
        </div>
      </div>
    </section>
  );
}
