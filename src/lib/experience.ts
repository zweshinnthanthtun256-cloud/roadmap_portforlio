export type Responsibility = {
  title: string;
  description: string;
  icon: "code" | "api" | "database" | "workflow" | "pipeline" | "server";
};

export type ExperienceEntry = {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  employmentType: string;
  summary: string;
  responsibilities: readonly Responsibility[];
  stack: readonly string[];
  confidentialityNote: string;
};

export const experience: readonly ExperienceEntry[] = [
  {
    id: "aya-bank",
    company: "AYA Bank",
    role: "Full-Stack Developer",
    period: "2025 — Present",
    location: "Yangon, Myanmar",
    employmentType: "Full-time",
    summary:
      "I build and maintain production applications that support internal banking workflows — from Laravel backends and database logic to the interfaces and delivery pipelines around them.",
    responsibilities: [
      {
        title: "Laravel application development",
        description:
          "Develop and maintain production applications with Laravel and PHP, including version upgrades, dependency updates and security improvements.",
        icon: "code",
      },
      {
        title: "Backend API development",
        description:
          "Build REST APIs, authentication and server-side business logic that connect internal workflows with reliable, validated data.",
        icon: "api",
      },
      {
        title: "Database management",
        description:
          "Design and maintain relational database logic, queries and data integrity for database-driven enterprise systems.",
        icon: "database",
      },
      {
        title: "Enterprise workflow development",
        description:
          "Translate operational requirements into dependable internal workflows, form handling, verification steps and role-based processes.",
        icon: "workflow",
      },
      {
        title: "CI/CD pipelines",
        description:
          "Work with GitLab CI/CD to support repeatable builds, checks and delivery of application changes.",
        icon: "pipeline",
      },
      {
        title: "Linux deployment & troubleshooting",
        description:
          "Deploy and support applications on Linux servers, investigate production issues and follow them through to a clear resolution.",
        icon: "server",
      },
    ],
    stack: ["PHP", "Laravel", "MySQL", "REST APIs", "Vue.js", "JavaScript", "GitLab CI/CD", "Linux"],
    confidentialityNote:
      "All details on this page are intentionally general. No confidential employer information, customer data, internal system names or proprietary code are described.",
  },
];

/** General areas of day-to-day work, used on the experience page. */
export const workingPrinciples: readonly { title: string; description: string }[] = [
  {
    title: "Production first",
    description:
      "Most of what I learn comes from real systems: upgrades that must not break workflows, queries that must stay fast, and bugs that need a calm root-cause analysis.",
  },
  {
    title: "Security as a habit",
    description:
      "Authentication, authorisation, validation and dependency hygiene are part of the definition of done — not a later hardening phase.",
  },
  {
    title: "Clear handovers",
    description:
      "Code is written to be maintained by the next engineer: small services, predictable naming, database constraints and documentation where decisions matter.",
  },
];
