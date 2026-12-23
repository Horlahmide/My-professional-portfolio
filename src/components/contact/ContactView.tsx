import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { CopyEmailCard } from "@/components/contact/CopyEmailCard";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { GlassAnchor } from "@/components/ui/GlassButton";
import { PROFILE } from "@/content/profile";

export function ContactView() {
  const github = PROFILE.socials.find((s) => s.id === "github");
  const linkedin = PROFILE.socials.find((s) => s.id === "linkedin");

  return (
    <section
      aria-label="Contact Ayoola Samuel"
      className="mx-auto flex min-h-0 w-full max-w-5xl flex-1 flex-col justify-center"
    >
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        {/* Left Column: Direct Outreach (5 cols, Server-rendered) */}
        <div className="space-y-5 lg:col-span-5">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Contact
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {PROFILE.contact.heading}
            </h1>
            <p className="text-xs leading-relaxed text-body sm:text-sm">
              {PROFILE.contact.intro}
            </p>
          </div>

          {PROFILE.email && <CopyEmailCard email={PROFILE.email} />}

          {/* Quick Links */}
          <div className="flex flex-wrap items-center gap-2">
            {PROFILE.email && (
              <GlassAnchor
                href={`mailto:${PROFILE.email}`}
                variant="secondary"
                size="sm"
              >
                <span>Email App</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </GlassAnchor>
            )}

            {github && (
              <GlassAnchor
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="sm"
              >
                <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </GlassAnchor>
            )}

            {linkedin && (
              <GlassAnchor
                href={linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="sm"
              >
                <LinkedInIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </GlassAnchor>
            )}

            <GlassAnchor
              href={PROFILE.cvPath}
              download="Ayoola-Samuel-Resume.pdf"
              variant="secondary"
              size="sm"
            >
              <span>Resume</span>
              <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
            </GlassAnchor>
          </div>

          <p className="font-mono text-xs text-muted">{PROFILE.location}</p>
        </div>

        {/* Right Column: Hardened Glass Contact Form (7 cols, Client Island) */}
        <ContactForm />
      </div>
    </section>
  );
}