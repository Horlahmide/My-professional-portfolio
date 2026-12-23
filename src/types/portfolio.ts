export type MediaClassification = "informative" | "decorative";

export interface ProjectMedia {
  src: string;
  alt: string;
  classification: MediaClassification;
}

export interface ProjectStackRole {
  name: string;
  role: string;
}

export interface ProjectRecord {
  slug: string;
  title: string;
  subtitle: string;
  category: "Independent Project" | "Collaborative Project" | "Client Project";
  domain: string;
  shortDescription: string;
  overview: string;
  problem: string;
  solution: string;
  keyFeatures: readonly string[];
  engineeringDecisions: readonly string[];
  technologiesUsed: readonly string[];
  stackRoles: readonly ProjectStackRole[];
  individualContributions?: readonly string[];
  challengesAndLearnings?: readonly string[];
  livePreview?: string;
  githubUrl?: string;
  media?: ProjectMedia;
  published: boolean;
  featured: boolean;
  displayOrder: number;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: readonly string[];
}

export interface EngineeringStage {
  number: string;
  title: string;
  description: string;
}

export interface SocialProfile {
  id: "github" | "linkedin";
  label: string;
  handle: string;
  href: string;
}

export interface ProfileContent {
  name: string;
  monogram: string;
  title: string;
  location: string;
  availabilityLabel: string;
  cvPath: string;
  email: string;
  hero: {
    greeting: string;
    headline: string;
    supportingCopy: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    coreStackStrip: readonly string[];
  };
  about: {
    paragraphs: readonly string[];
    philosophyQuote: string;
    philosophyDetail: string;
  };
  approach: readonly EngineeringStage[];
  contact: {
    heading: string;
    intro: string;
  };
  socials: readonly SocialProfile[];
}
