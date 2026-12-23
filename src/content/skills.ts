import type { SkillGroup } from "@/types/portfolio";

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: "frontend",
    category: "Frontend",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js (App Router)",
    ],
  },
  {
    id: "backend",
    category: "Backend",
    items: ["Node.js", "Next.js Route Handlers", "Express.js", "REST APIs"],
  },
  {
    id: "databases",
    category: "Databases & ORM",
    items: ["PostgreSQL", "Prisma ORM", "MongoDB", "Mongoose"],
  },
  {
    id: "tools",
    category: "Tools, Testing & AI",
    items: [
      "Git & GitHub",
      "Postman",
      "Vitest",
      "Vercel",
      "AI Coding Agents",
      "MCP Workflows",
    ],
  },
];

export const ENGINEERING_INTERESTS: readonly string[] = [
  "Backend engineering",
  "Database architecture & data modelling",
  "Application security",
  "System design",
  "Performance & scalability",
  "AI-assisted software engineering",
];
