"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProjectMedia } from "@/types/portfolio";

interface ProjectPreviewMediaProps {
  title: string;
  domain: string;
  media?: ProjectMedia;
  priority?: boolean;
  aspectClassName?: string;
}

export function ProjectPreviewMedia({
  title,
  domain,
  media,
  priority = false,
  aspectClassName = "aspect-[21/10]",
}: ProjectPreviewMediaProps) {
  const [failed, setFailed] = useState(false);

  const showImage = Boolean(media?.src) && !failed;
  const isDecorative = media?.classification === "decorative";

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-white/25 bg-surface-solid shadow-lg dark:border-white/15 ${aspectClassName}`}
    >
      {showImage && media ? (
        <Image
          src={media.src}
          alt={isDecorative ? "" : media.alt}
          aria-hidden={isDecorative ? true : undefined}
          fill
          preload={priority}
          fetchPriority={priority ? "high" : undefined}
          sizes="(max-width: 1024px) 100vw, 520px"
          onError={() => setFailed(true)}
          className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
        />
      ) : (
        /* Graceful editorial fallback when screenshot is not yet added or fails to load */
        <div
          className="flex h-full w-full flex-col justify-between p-4 sm:p-5"
          style={{
            backgroundImage:
              "radial-gradient(circle at 88% 92%, var(--glow-1) 0%, var(--glow-2) 40%, transparent 72%)",
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-border-strong" />
              <span className="h-2 w-2 rounded-full bg-border-strong" />
              <span className="h-2 w-2 rounded-full bg-border-strong" />
            </div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
              {domain}
            </span>
          </div>

          <div className="space-y-1">
            <p className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
              {title}
            </p>
            <p className="font-mono text-[11px] text-muted">
              Preview image pending · Live demo available
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
