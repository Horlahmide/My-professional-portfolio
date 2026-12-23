"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { GlassButton } from "@/components/ui/GlassButton";

interface CopyEmailCardProps {
  email: string;
}

export function CopyEmailCard({ email }: CopyEmailCardProps) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const handleCopyEmail = async () => {
    setCopyError(false);
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = email;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } catch {
        setCopyError(true);
      }
    }
  };

  return (
    <div className="space-y-1.5">
      <div className="glass-panel flex items-center justify-between gap-3 rounded-2xl p-3.5">
        <div className="min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
            Direct Email
          </p>
          <p className="truncate text-xs font-medium text-ink sm:text-sm">
            {email}
          </p>
        </div>
        <GlassButton
          variant="secondary"
          size="sm"
          onClick={handleCopyEmail}
          aria-label="Copy email address"
          className="shrink-0"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </GlassButton>
      </div>

      {copyError && (
        <p role="alert" className="text-[11px] text-red-600 dark:text-red-400">
          Could not copy automatically — please copy {email} manually.
        </p>
      )}

      <span className="sr-only" role="status" aria-live="polite">
        {copied ? "Email address copied to clipboard." : ""}
      </span>
    </div>
  );
}