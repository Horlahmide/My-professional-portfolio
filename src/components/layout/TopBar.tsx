import { ArrowDownToLine } from "lucide-react";
import Link from "next/link";
import { GlassAnchor } from "@/components/ui/GlassButton";
import { PROFILE } from "@/content/profile";

export function TopBar() {
  return (
    <header className="relative z-20 w-full px-5 pt-4 sm:px-10 sm:pt-6">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between">
        <Link
          href="/"
          aria-label={`${PROFILE.name} — Home`}
          className="font-display text-base font-bold tracking-tight text-ink transition-opacity hover:opacity-75"
        >
          {PROFILE.monogram}
          <span className="text-accent">.</span>
        </Link>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <span className="glass-pill hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-xs text-ink sm:inline-flex">
            <span
              className="h-1.5 w-1.5 rounded-full bg-emerald-500"
              aria-hidden="true"
            />
            {PROFILE.availabilityLabel}
          </span>

          <GlassAnchor
            href={PROFILE.cvPath}
            download="Ayoola-Samuel-Resume.pdf"
            variant="secondary"
            size="sm"
          >
            <span>Download Resume</span>
            <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
          </GlassAnchor>
        </div>
      </div>
    </header>
  );
}
