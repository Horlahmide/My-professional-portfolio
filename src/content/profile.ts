import type { ProfileContent } from "@/types/portfolio";

export const PROFILE: ProfileContent = {
  name: "Ayoola Samuel",
  monogram: "AS",
  title: "Software Developer",
  location: "Nigeria · Remote-ready",
  availabilityLabel: "Open to roles",
  cvPath: "/cv/Ayoola-Samuel-CV.pdf",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "ayoolasamuel.dev@gmail.com",
  hero: {
    greeting: "Hey, I'm Ayoola Samuel",
    headline: "Software Developer",
    supportingCopy:
      "Frontend-leaning with growing full-stack and backend depth — turning real-world problems into clean, practical web applications.",
    primaryCta: { label: "View Projects", href: "/projects" },
    secondaryCta: { label: "About & Stack", href: "/about" },
    coreStackStrip: [
      "TypeScript",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Prisma ORM",
    ],
  },
  about: {
    paragraphs: [
      "I'm Ayoola Samuel, a software developer who enjoys understanding how things work and turning ideas into practical software solutions.",
      "My journey started with frontend development, but my curiosity gradually led me into backend engineering, APIs, databases and application architecture.",
      "I enjoy exploring technical concepts, solving problems and building applications where functionality, usability and engineering quality come together.",
      "I'm continuously learning, experimenting with emerging technologies and improving my approach to building software.",
    ],
    philosophyQuote: "AI writes code; I do the thinking.",
    philosophyDetail:
      "I use AI coding agents to accelerate delivery while taking full ownership of architecture, edge cases, code review, testing, security, and maintainability.",
  },
  approach: [
    {
      number: "01",
      title: "Understand",
      description:
        "Clarify the problem, requirements, constraints, and edge cases before writing code.",
    },
    {
      number: "02",
      title: "Plan",
      description:
        "Define application architecture, data flow, schema design, and implementation strategy.",
    },
    {
      number: "03",
      title: "Build",
      description:
        "Translate the plan into clean, maintainable frontend and backend software.",
    },
    {
      number: "04",
      title: "Validate",
      description:
        "Test core workflows, review edge cases, and verify behaviour against requirements.",
    },
    {
      number: "05",
      title: "Improve",
      description:
        "Audit and refine performance, security, accessibility, and code quality.",
    },
  ],
  contact: {
    heading: "Let's Connect",
    intro:
      "Have an opportunity, an interesting project or an idea worth exploring? I'd be happy to connect, exchange ideas and explore possibilities. Let's talk.",
  },
  socials: [
    {
      id: "github",
      label: "GitHub",
      handle: "@Horlahmide",
      href: "https://github.com/Horlahmide",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "olamidesamuel-dev",
      href: "https://www.linkedin.com/in/olamidesamuel-dev",
    },
  ],
};
