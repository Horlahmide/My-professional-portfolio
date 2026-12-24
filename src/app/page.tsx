import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { GlassLink } from "@/components/ui/GlassButton";
import { PROFILE } from "@/content/profile";
import { getFeaturedProject } from "@/lib/projects";

export default function HomePage() {
  const featuredProject = getFeaturedProject();

  return (
    <section className="mx-auto flex min-h-0 w-full max-w-5xl flex-1 flex-col justify-between">
      {/* Main Editorial Hero */}
      <div className="my-auto w-full py-2">
        <p className="text-base font-medium tracking-tight text-ink sm:text-xl">
          {PROFILE.hero.greeting}
        </p>

        <div
          className="my-4 h-px w-20 bg-ink/45 sm:my-5 sm:w-24"
          aria-hidden="true"
        />

        <h1 className="font-display text-[clamp(2.25rem,5.5vw,4.5rem)] font-bold leading-[1.06] tracking-tight text-ink sm:whitespace-nowrap">
          {PROFILE.hero.headline}
        </h1>

        <p className="mt-4 max-w-xl text-sm leading-relaxed text-body sm:mt-5 sm:text-base">
          {PROFILE.hero.supportingCopy}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7">
          <GlassLink href={PROFILE.hero.primaryCta.href} variant="primary">
            <span>{PROFILE.hero.primaryCta.label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </GlassLink>

          <GlassLink href={PROFILE.hero.secondaryCta.href} variant="secondary">
            {PROFILE.hero.secondaryCta.label}
          </GlassLink>
        </div>
      </div>

      {/* Subtle Bottom Proof Strip */}
      <div className="mb-2 mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4 text-xs sm:mb-8">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
          <span className="font-mono uppercase tracking-wider text-muted">
            Core Stack
          </span>
          <span className="text-border-strong" aria-hidden="true">
            /
          </span>
          <ul className="flex flex-wrap items-center gap-1.5">
            {PROFILE.hero.coreStackStrip.map((tech) => (
              <li
                key={tech}
                className="glass-pill rounded-full px-2.5 py-0.5 font-mono text-[11px] text-ink"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {featuredProject && (
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 font-medium text-ink transition-colors hover:text-accent"
          >
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
              Featured:
            </span>
            <span>{featuredProject.title}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          </Link>
        )}
      </div>
    </section>
  );
}
