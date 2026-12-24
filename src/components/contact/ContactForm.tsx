"use client";

import { Loader2, Send } from "lucide-react";
import { useRef, useState } from "react";
import { GlassButton } from "@/components/ui/GlassButton";
import { contactSchema } from "@/lib/validation/contact";

type SubmitStatus =
  | "idle"
  | "submitting"
  | "success"
  | "validation-error"
  | "submit-error";

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactForm() {
  const mountedAtRef = useRef<number | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const captureInteractionStart = () => {
    if (mountedAtRef.current === null) {
      mountedAtRef.current = Date.now();
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;

    const candidate = {
      name,
      email,
      subject,
      message,
      website,
      startedAt: mountedAtRef.current ?? Date.now() - 2000,
    };

    const parsed = contactSchema.safeParse(candidate);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FieldErrors | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setStatus("validation-error");
      setStatusMessage("Please fix the highlighted fields before sending.");
      return;
    }

    setFieldErrors({});
    setStatus("submitting");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(candidate),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setStatus(data.fieldErrors ? "validation-error" : "submit-error");
        setStatusMessage(
          data.error ?? "Unable to send your message. Please try again.",
        );
        return;
      }

      // Clear fields only on verified server-side delivery
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setWebsite("");
      mountedAtRef.current = null;
      setStatus("success");
      setStatusMessage(
        data.message ?? "Message sent! Thank you — I'll get back to you soon.",
      );
    } catch {
      setStatus("submit-error");
      setStatusMessage(
        "Network error while sending. Your message is preserved — please retry.",
      );
    }
  };

  return (
    <div className="glass-panel rounded-3xl p-5 sm:p-6 lg:col-span-7">
      <form onSubmit={handleSubmit} noValidate className="space-y-3">
        {/* Honeypot (off-screen anti-bot trap) */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <label
              htmlFor="contact-name"
              className="block font-mono text-[11px] uppercase tracking-wider text-muted"
            >
              Full Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              maxLength={80}
              placeholder="Jane Doe"
              value={name}
              onFocus={captureInteractionStart}
              onChange={(e) => {
                captureInteractionStart();
                setName(e.target.value);
                if (fieldErrors.name) {
                  setFieldErrors((prev) => ({ ...prev, name: undefined }));
                }
              }}
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={fieldErrors.name ? "err-name" : undefined}
              className="glass-input min-h-11 w-full rounded-xl px-3.5 py-2 text-xs sm:min-h-0 sm:text-sm"
            />
            {fieldErrors.name && (
              <p id="err-name" className="text-[11px] text-red-600 dark:text-rose-300">
                {fieldErrors.name}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <label
              htmlFor="contact-email"
              className="block font-mono text-[11px] uppercase tracking-wider text-muted"
            >
              Email Address
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              maxLength={120}
              placeholder="jane@company.com"
              value={email}
              onFocus={captureInteractionStart}
              onChange={(e) => {
                captureInteractionStart();
                setEmail(e.target.value);
                if (fieldErrors.email) {
                  setFieldErrors((prev) => ({ ...prev, email: undefined }));
                }
              }}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? "err-email" : undefined}
              className="glass-input min-h-11 w-full rounded-xl px-3.5 py-2 text-xs sm:min-h-0 sm:text-sm"
            />
            {fieldErrors.email && (
              <p id="err-email" className="text-[11px] text-red-600 dark:text-rose-300">
                {fieldErrors.email}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-1">
          <label
            htmlFor="contact-subject"
            className="block font-mono text-[11px] uppercase tracking-wider text-muted"
          >
            Subject
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            maxLength={120}
            placeholder="Software Developer Role or Project Inquiry"
            value={subject}
            onFocus={captureInteractionStart}
            onChange={(e) => {
              captureInteractionStart();
              setSubject(e.target.value);
              if (fieldErrors.subject) {
                setFieldErrors((prev) => ({ ...prev, subject: undefined }));
              }
            }}
            aria-invalid={Boolean(fieldErrors.subject)}
            aria-describedby={fieldErrors.subject ? "err-subject" : undefined}
            className="glass-input min-h-11 w-full rounded-xl px-3.5 py-2 text-xs sm:min-h-0 sm:text-sm"
          />
          {fieldErrors.subject && (
            <p id="err-subject" className="text-[11px] text-red-600 dark:text-rose-300">
              {fieldErrors.subject}
            </p>
          )}
        </div>

        <div className="space-y-1">
          <label
            htmlFor="contact-message"
            className="block font-mono text-[11px] uppercase tracking-wider text-muted"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={3}
            required
            maxLength={2000}
            placeholder="Tell me about the role, team, or project..."
            value={message}
            onFocus={captureInteractionStart}
            onChange={(e) => {
              captureInteractionStart();
              setMessage(e.target.value);
              if (fieldErrors.message) {
                setFieldErrors((prev) => ({ ...prev, message: undefined }));
              }
            }}
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={fieldErrors.message ? "err-message" : undefined}
            className="glass-input w-full resize-none rounded-xl px-3.5 py-2 text-xs sm:text-sm"
          />
          {fieldErrors.message && (
            <p id="err-message" className="text-[11px] text-red-600 dark:text-rose-300">
              {fieldErrors.message}
            </p>
          )}
        </div>

        {/* Feedback & Submit Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="min-h-[20px] flex-1 text-xs">
            {status === "success" && (
              <p
                role="status"
                aria-live="polite"
                className="font-medium text-emerald-600 dark:text-emerald-400"
              >
                {statusMessage}
              </p>
            )}
            {(status === "validation-error" || status === "submit-error") && (
              <p
                role="alert"
                className="font-medium text-red-600 dark:text-rose-300"
              >
                {statusMessage}
              </p>
            )}
            {status === "idle" && (
              <p className="font-mono text-[11px] text-muted">
                Validated &amp; spam-protected
              </p>
            )}
          </div>

          <GlassButton
            type="submit"
            variant="primary"
            disabled={status === "submitting"}
            aria-busy={status === "submitting"}
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <span>
                  {status === "submit-error" ? "Retry Send" : "Send Message"}
                </span>
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
              </>
            )}
          </GlassButton>
        </div>
      </form>
    </div>
  );
}