import type { ProjectRecord } from "@/types/portfolio";

export const PROJECTS: readonly ProjectRecord[] = [
  {
    slug: "pharmacore",
    title: "PharmaCore",
    subtitle: "Pharmacy Management & Inventory System",
    category: "Independent Project",
    domain: "Healthcare Operations",
    shortDescription:
      "A pharmacy management application featuring batch-level inventory control, medicine expiry monitoring, point of sale, role-based access control, and automatic FEFO stock allocation.",
    overview:
      "PharmaCore streamlines day-to-day pharmacy operations by replacing manual stock tracking with structured batch inventory, expiry visibility, controlled user roles, and point-of-sale workflows.",
    problem:
      "Inspired by observing how a working pharmacy relied on software to manage daily operations, I explored how to model accurate medicine stock, multiple expiry dates per product, and safe dispensing workflows without manual errors.",
    solution:
      "Independently planned and built a full-stack Next.js application backed by PostgreSQL and Prisma ORM, implementing batch-level inventory records, expiry monitoring, RBAC permissions, and automatic First Expired, First Out (FEFO) stock allocation at checkout.",
    keyFeatures: [
      "Batch-level medicine inventory management",
      "Automatic FEFO (First Expired, First Out) stock allocation",
      "Medicine expiry tracking and visibility",
      "Point-of-sale (POS) checkout workflow",
      "Role-based access control (RBAC)",
      "Unit testing with Vitest and API verification with Postman",
    ],
    engineeringDecisions: [
      "Modelled inventory at the batch level rather than a flat product count so expiry dates and FEFO allocation remain accurate.",
      "Used Prisma ORM with PostgreSQL for relational integrity across products, batches, sales, and user roles.",
      "Validated core allocation logic with Vitest unit tests and tested API endpoints with Postman.",
    ],
    technologiesUsed: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma ORM",
      "Vitest",
      "Postman",
    ],
    stackRoles: [
      {
        name: "Next.js & TypeScript",
        role: "Full-stack application UI, routing, and type-safe server handlers",
      },
      {
        name: "PostgreSQL & Prisma ORM",
        role: "Relational schema modelling for batches, expiry dates, sales, and roles",
      },
      {
        name: "Vitest & Postman",
        role: "Unit testing for allocation logic and API endpoint verification",
      },
    ],
    livePreview: "https://pharmacore-demo.vercel.app/",
    githubUrl:
      "https://github.com/Horlahmide/Pharmacy-Inventory-Management-System",
    media: {
      src: "/images/projects/pharmacore.png",
      alt: "PharmaCore pharmacy management dashboard displaying batch inventory and expiry tracking",
      classification: "informative",
    },
    published: true,
    featured: true,
    displayOrder: 1,
  },
  {
    slug: "unispend",
    title: "UniSpend",
    subtitle: "Student Meal-Plan & Budget Tracker",
    category: "Independent Project",
    domain: "Personal Finance",
    shortDescription:
      "A full-stack financial tracking application that helps students monitor cafeteria spending, manage daily budgets, track expenses, and understand their spending patterns.",
    overview:
      "UniSpend gives university students a clear, structured view of their meal-plan balance and daily spending allowance so limited periodic budgets last across the semester.",
    problem:
      "Students managing fixed meal plans or periodic cafeteria budgets often lose track of daily spending and run short before the period ends.",
    solution:
      "Built a full-stack Next.js and PostgreSQL application with Prisma ORM to record cafeteria expenses, monitor remaining balance, and surface clear daily spending patterns.",
    keyFeatures: [
      "Cafeteria expense logging and history",
      "Remaining meal-plan balance monitoring",
      "Daily spending allowance awareness",
      "Spending pattern visibility for students",
    ],
    engineeringDecisions: [
      "Structured relational expense and budget records in PostgreSQL via Prisma ORM for consistent balance calculations.",
      "Kept the interface fast and focused so students can log daily cafeteria expenses in seconds.",
    ],
    technologiesUsed: ["Next.js", "TypeScript", "Prisma ORM", "PostgreSQL"],
    stackRoles: [
      {
        name: "Next.js & TypeScript",
        role: "Responsive frontend interface and type-safe full-stack routes",
      },
      {
        name: "PostgreSQL & Prisma ORM",
        role: "Structured persistence for budgets, transactions, and balances",
      },
    ],
    livePreview: "https://uni-spend-sigma.vercel.app/",
    githubUrl: "https://github.com/Horlahmide/UniSpend",
    media: {
      src: "/images/projects/unispend.png",
      alt: "UniSpend student meal-plan tracker showing remaining balance and cafeteria expenses",
      classification: "informative",
    },
    published: true,
    featured: false,
    displayOrder: 2,
  },
  {
    slug: "lumenvault",
    title: "LumenVault",
    subtitle: "Cloud File Storage Application",
    category: "Collaborative Project",
    domain: "Cloud Storage",
    shortDescription:
      "A team-built cloud file storage application enabling users to upload, organize, manage, and share files — where I implemented file sharing, Zod validation, file operations, and folder management.",
    overview:
      "LumenVault is a collaborative full-stack cloud storage platform built with a team using React, Express.js, MongoDB, Mongoose, JWT authentication, and Cloudinary.",
    problem:
      "Users needed a unified interface and reliable API layer to organize files into folders, perform safe rename/delete operations, validate payloads, and share files cleanly.",
    solution:
      "Collaborated within a team codebase to build and integrate core file and folder management endpoints, request validation with Zod, and file-sharing flows.",
    keyFeatures: [
      "File upload, organization, and cloud storage via Cloudinary",
      "Folder creation and management workflows",
      "File renaming and deletion operations",
      "Structured file-sharing functionality",
      "Schema-based API validation with Zod and JWT authentication",
    ],
    individualContributions: [
      "Implemented file-sharing functionality",
      "Implemented Zod-based request validation",
      "Worked on file deletion and file renaming logic",
      "Contributed to folder management workflows",
    ],
    engineeringDecisions: [
      "Introduced Zod validation schemas on API inputs to catch malformed file and folder payloads before database operations.",
      "Scoped folder and file mutation endpoints cleanly so team features integrated without conflicts.",
    ],
    technologiesUsed: [
      "React",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Zod",
      "JWT",
      "Cloudinary",
    ],
    stackRoles: [
      {
        name: "React",
        role: "Client interface for browsing folders, files, and sharing flows",
      },
      {
        name: "Express.js, MongoDB & Mongoose",
        role: "REST API layer and document persistence for files and folders",
      },
      {
        name: "Zod, JWT & Cloudinary",
        role: "Payload validation, auth protection, and cloud media storage",
      },
    ],
    livePreview: "https://capstone-cloud-file-storage.vercel.app/",
    githubUrl: "https://github.com/Iconvibes/capstone-cloud-file-storage",
    media: {
      src: "/images/projects/LumenVault.png",
      alt: "LumenVault cloud file storage workspace showing folders and file management controls",
      classification: "informative",
    },
    published: true,
    featured: false,
    displayOrder: 3,
  },
  {
    slug: "by-design-studio",
    title: "By Design Studio",
    subtitle: "Video Editing Studio Portfolio",
    category: "Client Project",
    domain: "Creative Studio Web",
    shortDescription:
      "A modern portfolio website built for a video editing studio, emphasizing clean visual presentation, responsive layout structure, and straightforward client navigation.",
    overview:
      "By Design Studio showcases a video editing studio's creative work through a responsive, visually focused web presence designed for prospective clients.",
    problem:
      "The studio needed a clean, fast-loading portfolio website to present its video editing services and work clearly across desktop and mobile devices.",
    solution:
      "Implemented a responsive frontend portfolio focused on clean layout hierarchy, crisp media presentation, and intuitive navigation.",
    keyFeatures: [
      "Clean, responsive studio portfolio layout",
      "Focused presentation of creative editing work",
      "Fast static delivery deployed on Vercel",
      "Clear navigation and client inquiry path",
    ],
    engineeringDecisions: [
      "Prioritized lightweight frontend implementation and responsive grids so media-heavy creative work remains fast and scannable on all devices.",
      "Maintained clean component structure and consistent visual spacing across sections.",
    ],
    technologiesUsed: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    stackRoles: [
      {
        name: "Next.js & React",
        role: "Responsive multi-section frontend architecture and fast page delivery",
      },
      {
        name: "TypeScript & Tailwind CSS",
        role: "Type-safe component structure and consistent responsive styling",
      },
      {
        name: "Vercel",
        role: "Production hosting and edge asset delivery",
      },
    ],
    livePreview: "https://by-design-studios-portfolio.vercel.app/",
    githubUrl: "https://github.com/Horlahmide/By-Design-Studios-portfolio",
    media: {
      src: "/images/projects/by-design-studio.png",
      alt: "By Design Studio video editing portfolio website showcase",
      classification: "informative",
    },
    published: true,
    featured: false,
    displayOrder: 4,
  },
];
