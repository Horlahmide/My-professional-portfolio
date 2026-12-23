"use client";

import { useState } from "react";
import { PROFILE } from "@/content/profile";
import { ENGINEERING_INTERESTS, SKILL_GROUPS } from "@/content/skills";

type AboutTabId = "overview" | "stack" | "approach";

const TABS: readonly { id: AboutTabId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "stack", label: "Tech Stack" },
  { id: "approach", label: "Engineering Approach" },
] as const;

export function AboutTabs() {
  const [activeTab, setActiveTab] = useState<AboutTabId>("overview");

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = TABS.findIndex((t) => t.id === activeTab);
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = TABS[(currentIndex + 1) % TABS.length];
      if (next) setActiveTab(next.id);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = TABS[(currentIndex - 1 + TABS.length) % TABS.length];
      if (prev) setActiveTab(prev.id);
    }
  };

  return (
    <section
      aria-label="About Ayoola Samuel"
      className="mx-auto flex min-h-0 w-full max-w-5xl flex-1 flex-col justify-center gap-4"
    >
      {/* Header + Accessible 3-Tab Switcher */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            About Me
          </p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Mindset &amp; Capabilities
          </h1>
        </div>

        <div
          role="tablist"
          aria-label="About sections"
          onKeyDown={handleKeyDown}
          className="flex flex-wrap items-center gap-1.5"
        >
          {TABS.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  selected
                    ? "glass-btn-primary"
                    : "glass-btn-secondary text-muted hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Unified Glassmorphic Stage */}
      <div className="glass-panel rounded-3xl p-5 sm:p-7">
        {/* Tab 1: Overview & Philosophy */}
        {activeTab === "overview" && (
          <div
            id="panel-overview"
            role="tabpanel"
            aria-labelledby="tab-overview"
            className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center"
          >
            <div className="space-y-3 text-xs leading-relaxed text-body sm:text-sm lg:col-span-7">
              {PROFILE.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border-subtle bg-surface p-5 backdrop-blur-md lg:col-span-5">
              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                  Development Philosophy
                </p>
                <p className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                  &ldquo;{PROFILE.about.philosophyQuote}&rdquo;
                </p>
                <p className="text-xs leading-relaxed text-body">
                  {PROFILE.about.philosophyDetail}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-3 font-mono text-[11px] text-muted">
                <span>{PROFILE.title}</span>
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Categorized Technical Stack & Engineering Interests */}
        {activeTab === "stack" && (
          <div
            id="panel-stack"
            role="tabpanel"
            aria-labelledby="tab-stack"
            className="space-y-4"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.id}
                  className="rounded-2xl border border-border-subtle bg-surface p-4 backdrop-blur-md"
                >
                  <h2 className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    {group.category}
                  </h2>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="glass-pill rounded-full px-2.5 py-0.5 font-mono text-[11px] text-ink"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-border-subtle pt-3 text-xs">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Engineering Interests:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {ENGINEERING_INTERESTS.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-border-subtle px-2.5 py-0.5 text-[11px] text-body"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: 5-Stage Engineering Approach */}
        {activeTab === "approach" && (
          <div
            id="panel-approach"
            role="tabpanel"
            aria-labelledby="tab-approach"
            className="space-y-4"
          >
            <p className="max-w-2xl text-xs leading-relaxed text-body sm:text-sm">
              I prefer understanding the problem, planning the architecture, and
              identifying edge cases before writing code — then validating and
              improving every layer.
            </p>

            <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {PROFILE.approach.map((stage) => (
                <li
                  key={stage.number}
                  className="flex flex-col justify-between gap-2 rounded-2xl border border-border-subtle bg-surface p-4 backdrop-blur-md"
                >
                  <span className="font-mono text-xs font-semibold text-accent">
                    {stage.number}
                  </span>
                  <div className="space-y-1">
                    <h2 className="font-display text-sm font-bold text-ink">
                      {stage.title}
                    </h2>
                    <p className="text-xs leading-relaxed text-body">
                      {stage.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}
