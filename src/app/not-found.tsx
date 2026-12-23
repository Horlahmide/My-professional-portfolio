import { ArrowLeft, FolderKanban } from "lucide-react";
import { GlassLink } from "@/components/ui/GlassButton";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-0 w-full max-w-xl flex-1 flex-col items-center justify-center text-center">
      <div className="glass-panel w-full space-y-5 rounded-3xl p-8 sm:p-10">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          404 · Not Found
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Page not found
        </h1>
        <p className="text-xs leading-relaxed text-body sm:text-sm">
          The page or project route you requested does not exist or has been
          moved.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <GlassLink href="/" variant="primary" size="sm">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Return Home</span>
          </GlassLink>
          <GlassLink href="/projects" variant="secondary" size="sm">
            <FolderKanban className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View Projects</span>
          </GlassLink>
        </div>
      </div>
    </section>
  );
}
