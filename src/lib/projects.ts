export type ProjectCategory = "software" | "cloud" | "data";

export type ProjectKind = "portfolio" | "private" | "learning";

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ArchitectureLayer = {
  title: string;
  description: string;
  components: readonly string[];
};

export type ProjectArchitecture = {
  overview: string;
  layers: readonly ArchitectureLayer[];
};

export type Project = {
  slug: string;
  name: string;
  category: ProjectCategory;
  kind: ProjectKind;
  status: string;
  year?: string;
  featured: boolean;
  tagline: string;
  summary: string;
  /** The recruiter-friendly short version: one crisp line each, rendered in the "30-second read" panel. */
  quickTake: {
    problem: string;
    approach: string;
    outcome: string;
  };
  description: string;
  stack: readonly string[];
  repositoryUrl: string | null;
  demoUrl: string | null;
  image: ProjectImage | null;
  problem: string;
  solution: string;
  architecture: ProjectArchitecture;
  implementation: readonly string[];
  challenges: readonly string[];
  results: readonly string[];
  resultsNote: string;
  linksNote: string;
};

export const projectCategories: readonly {
  id: ProjectCategory;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  {
    id: "software",
    label: "Software Engineering",
    shortLabel: "Software",
    description: "Production-style full-stack applications: Laravel backends, typed front ends and enterprise workflows.",
  },
  {
    id: "cloud",
    label: "Cloud Engineering",
    shortLabel: "Cloud",
    description: "Learning builds focused on AWS infrastructure, Linux, Docker and infrastructure as code with Terraform.",
  },
  {
    id: "data",
    label: "Data Engineering",
    shortLabel: "Data",
    description: "Learning builds exploring ingestion, transformation and analytics on AWS with Python and SQL.",
  },
];

export const projectKinds: Record<ProjectKind, { label: string; isLearning: boolean }> = {
  portfolio: { label: "Portfolio build", isLearning: false },
  private: { label: "Private project", isLearning: false },
  learning: { label: "Learning build", isLearning: true },
};

const GITHUB = "https://github.com/zweshinnthanthtun256-cloud";

export const projects: readonly Project[] = [
  {
    slug: "coreflow-crm",
    name: "CoreFlow CRM",
    category: "software",
    kind: "portfolio",
    status: "Portfolio build",
    year: "2026",
    featured: true,
    tagline: "Multi-tenant CRM with isolated company workspaces",
    summary:
      "A multi-tenant Laravel CRM where every company works inside its own isolated workspace — contacts, opportunities, tasks, billing verification and audit activity.",
    quickTake: {
      problem: "Small sales teams need a shared CRM, but tenant leaks and tangled permissions make multi-tenant SaaS hard to trust.",
      approach: "One Laravel monolith with company-isolated workspaces, role-based access, seat limits and audited billing checks.",
      outcome: "Contacts, deals, tasks, invitations, billing verification and audit trails are implemented. Source is on GitHub; no hosted demo.",
    },
    description:
      "CoreFlow CRM is a production-oriented, multi-tenant Laravel application built as a portfolio project. It focuses on the parts of SaaS that are easy to underestimate: tenant isolation, role-based access, invitation and seat rules, and verifiable billing workflows without a payment gateway.",
    stack: ["Laravel 13", "PHP 8.4", "Blade", "Bootstrap", "MySQL", "SQLite (tests)", "PHPUnit"],
    repositoryUrl: `${GITHUB}/multi_tenant`,
    demoUrl: null,
    image: {
      src: "/projects/coreflow-crm.jpg",
      alt: "CoreFlow CRM landing page with the headline 'More connection. Less busywork.' and a customer journey panel.",
      width: 1280,
      height: 720,
    },
    problem:
      "Small sales teams often run on spreadsheets and shared inboxes. A single-tenant CRM avoids isolation problems but cannot serve multiple companies, while naive multi-tenancy leaks data between tenants and makes permissions hard to reason about.",
    solution:
      "A shared-database, multi-tenant CRM that separates platform administration from company workspaces. Every tenant-scoped record is isolated by company, access is role-based, and sensitive flows — invitations, billing access and AI features — are gated by explicit checks and human review.",
    architecture: {
      overview:
        "One Laravel monolith serving two audiences: platform administrators who approve and operate company workspaces, and company users who work inside a single isolated tenant.",
      layers: [
        {
          title: "Interface layer",
          description: "Responsive Blade and Bootstrap views for platform administrators and company workspaces.",
          components: ["Company workspace UI", "Platform admin console"],
        },
        {
          title: "Application layer",
          description: "Laravel controllers, policies, validation and queued work behind clear domain boundaries.",
          components: [
            "Authentication & session security",
            "Company isolation & role-based access",
            "Contacts, leads & opportunities",
            "Invitations & seat limits",
            "Billing verification",
            "Audit trail & snapshots",
            "Optional OpenAI summaries",
          ],
        },
        {
          title: "Data layer",
          description: "Relational storage with company-scoped records and private snapshots.",
          components: ["MySQL (production)", "SQLite (feature test suite)", "Company-scoped records"],
        },
      ],
    },
    implementation: [
      "Shared-database company isolation with separate platform and company administration areas.",
      "Active-account checks, login throttling, password reset, email verification and session authentication.",
      "Registration approval, secure single-use team invitations, seat limits and role-based actions.",
      "Contacts and leads, opportunity stages, assignments, notes, follow-up tasks and reminders.",
      "Validated CSV import/export and a full workspace CRM export.",
      "Manual invoices with customer-submitted transfer references and administrator verification, plus bounded trial/paid access and renewal cancellation — no payment gateway subscription required.",
      "Optional OpenAI summaries and follow-up drafts behind company consent, quotas and human review.",
      "Reversible company archiving, audit activity, private database snapshots and a Linux CI pipeline with a MySQL 8.4 test job.",
    ],
    challenges: [
      "Keeping tenant boundaries consistent across every query, route and admin action — isolation has to be enforced in the application layer, not hidden in the UI.",
      "Designing billing verification around bank transfers instead of cards, which required deliberate states for trial, paid access and renewal cancellation.",
      "Treating AI features as assistive: disabled by default, opt-in per company, quota-limited and never autonomous.",
    ],
    results: [
      "A working multi-tenant CRM covering contacts, opportunities, tasks, invitations, billing verification, exports and auditing.",
      "A PHPUnit feature suite that runs on SQLite locally and against MySQL 8.4 in CI.",
      "Repository documentation covers local setup, upgrade notes and operational boundaries.",
    ],
    resultsNote:
      "This is a portfolio build. No customer deployments, revenue or usage metrics are claimed, and no customer data exists.",
    linksNote:
      "No hosted demo is currently available, so the repository is the primary reference. Setup instructions are in the README.",
  },
  {
    slug: "stockpilot",
    name: "StockPilot",
    category: "software",
    kind: "portfolio",
    status: "Portfolio build",
    year: "2026",
    featured: true,
    tagline: "Inventory & warehouse platform with an immutable stock ledger",
    summary:
      "A separated React and Laravel inventory platform with an immutable stock ledger, warehouse transfers, purchasing, sales and role-based access.",
    quickTake: {
      problem: "Editing stock quantities in place loses updates under concurrency, double-counts transfers and erases audit trails.",
      approach: "A React 19 SPA over a Laravel 13 REST API; every stock change locks the row and appends an immutable ledger entry.",
      outcome: "14 backend tests with 31 assertions pass; purchasing, transfers, sales and reporting are built. No hosted demo.",
    },
    description:
      "StockPilot is an inventory and warehouse management portfolio application split into a React 19 single-page front end and a versioned Laravel 13 REST API. The front end communicates with the backend only over HTTP using Sanctum SPA cookie authentication.",
    stack: ["React 19", "Vite", "Laravel 13", "MySQL 8", "Redis", "Sanctum", "Docker"],
    repositoryUrl: `${GITHUB}/Stock-Pilot`,
    demoUrl: null,
    image: {
      src: "/projects/stockpilot.jpg",
      alt: "StockPilot dashboard showing inventory KPIs, low-stock alerts and operational navigation.",
      width: 1271,
      height: 715,
    },
    problem:
      "Inventory systems break when stock quantities are edited in place: concurrent movements overwrite each other, transfers double-count goods, and audit trails disappear. StockPilot set out to model stock as a ledger that can be trusted.",
    solution:
      "A modular Laravel monolith with thin controllers and transactional services. Every quantity mutation locks the inventory row, appends an immutable stock movement and updates low-stock state in the same transaction, while React consumes a documented versioned API.",
    architecture: {
      overview:
        "A decoupled single-page app and REST API, backed by MySQL and Redis, with queue workers and schedulers running as separate Docker services next to the API.",
      layers: [
        {
          title: "Client",
          description: "React 19 admin shell with protected routes, data tables and dashboard charts.",
          components: ["React 19 + Vite SPA", "Sanctum cookie authentication", "Role-aware interface"],
        },
        {
          title: "API",
          description: "Laravel 13 modular monolith exposing versioned REST endpoints over HTTP only.",
          components: ["/api/v1 REST API", "Policies & RBAC", "Transactional inventory services", "Validation & API error handling"],
        },
        {
          title: "Data & background work",
          description: "Durable relational data with queue-backed and scheduled jobs.",
          components: ["MySQL 8", "Redis queue", "Queue worker", "Laravel scheduler"],
        },
        {
          title: "Runtime",
          description: "Containerised local stack with separate services per responsibility.",
          components: ["Docker Compose", "MySQL", "Redis", "API + queue + scheduler + web"],
        },
      ],
    },
    implementation: [
      "Sanctum cookie authentication, active-account middleware, RBAC and warehouse assignments.",
      "Products, hierarchical categories, brands, units, suppliers, warehouses and per-warehouse inventory.",
      "Immutable stock movement ledger with manual stock in/out, reservations, negative-stock prevention and low-stock alerts.",
      "Purchase order receiving, transfer approval/shipping/receiving without in-transit duplication, sales orders and adjustments.",
      "Audit logs, settings, printable SVG barcodes, report views with filters and CSV inventory export.",
      "Docker services for MySQL, Redis, API, queue worker, scheduler and web, plus a demo seeder for local use only.",
    ],
    challenges: [
      "Preventing duplicate balances and duplicate business references with database constraints rather than application checks alone.",
      "Modelling transfer workflows so goods in transit are never counted twice across warehouses.",
      "Keeping the API authoritative: every rule is enforced server-side through policies and transactional services, independent of UI visibility.",
    ],
    results: [
      "Verified in the repository: 14 backend tests pass with 31 assertions, MySQL migrations and seeders complete, frontend lint reports no warnings, and the production frontend build succeeds.",
      "A complete workflow surface: products, suppliers, warehouses, purchasing, transfers, sales, adjustments, reporting and audit history.",
      "Documented API contracts and local Docker setup.",
    ],
    resultsNote:
      "Figures above are the verification results recorded in the project README at the time of writing. No production usage, uptime or customer metrics are claimed.",
    linksNote:
      "No hosted demo is currently available. Repository setup, API documentation and development demo-account instructions are in the README.",
  },
  {
    slug: "jobsphere",
    name: "JobSphere",
    category: "software",
    kind: "portfolio",
    status: "Portfolio build",
    year: "2026",
    featured: true,
    tagline: "Role-aware recruitment platform for seekers, employers and admins",
    summary:
      "A role-aware recruitment platform for candidates, employers and administrators — job lifecycle, applications, interviews, notifications and analytics.",
    quickTake: {
      problem: "Job boards serve seekers, employers and admins at once — each needs different permissions and a different workflow.",
      approach: "Laravel 12 with Inertia and React: role-aware auth, company-scoped employer access and conflict-aware interview scheduling.",
      outcome: "Applications, interviews, notifications and analytics are implemented. Source is on GitHub; the old demo is retired.",
    },
    description:
      "JobSphere (repository: Job-Portal-System) is a production-oriented job portal built with Laravel 12, React 19, Inertia.js, Tailwind CSS and MySQL. It separates candidate, employer and administrator capabilities end to end, from registration and company pages to application timelines and interview scheduling.",
    stack: ["Laravel 12", "React 19", "Inertia.js", "Tailwind CSS", "MySQL 8", "Redis", "Docker", "Nginx"],
    repositoryUrl: `${GITHUB}/Job-Portal-System`,
    demoUrl: null,
    image: {
      src: "/projects/jobsphere.jpg",
      alt: "JobSphere homepage with the headline 'Build your next chapter with the right opportunity.' and a job search bar.",
      width: 1265,
      height: 712,
    },
    problem:
      "Job boards involve three audiences with different permissions and workflows: seekers need a clear application journey, employers need control over postings and applicants, and administrators need oversight without bypassing privacy.",
    solution:
      "A single Laravel and Inertia application with role-aware authentication, employer access derived from company membership, private resume storage, conflict-aware interview scheduling and application state transitions recorded in a history table.",
    architecture: {
      overview:
        "Server-driven Inertia pages rendered with React, backed by Laravel controllers, form requests, policies, queue jobs and MySQL.",
      layers: [
        {
          title: "Presentation",
          description: "React 19 pages rendered through Inertia.js and styled with Tailwind CSS.",
          components: ["Seeker portal", "Employer workspace", "Administration & analytics"],
        },
        {
          title: "Application",
          description: "Laravel 12 with controllers delegating to form requests, policies and domain services.",
          components: [
            "Role-aware authentication",
            "Job lifecycle",
            "Application timelines",
            "Interview scheduling",
            "Notifications & recommendations",
            "Audit logging",
          ],
        },
        {
          title: "Data & operations",
          description: "MySQL data with queue-backed work and documented container deployment.",
          components: ["MySQL 8", "Redis queue", "Queue workers", "Docker · MySQL · Redis · Nginx", "MySQL 8.4 CI job"],
        },
      ],
    },
    implementation: [
      "Role-aware registration and authentication for job seekers, employers and administrators.",
      "Scored candidate profiles with languages and certifications, plus private PDF resumes.",
      "Company membership and public brand pages; employer access is derived from the authenticated user's membership on the server.",
      "Complete employer job management; public queries only return published, non-expired jobs.",
      "Application timelines and withdrawal, with a unique database constraint preventing duplicate applications under concurrent requests.",
      "Conflict-aware interview scheduling, in-app notifications, recommendations, reports and audit logging.",
      "Administration analytics and settings, with demo seed accounts restricted to local and testing environments.",
      "A focused security feature suite running against MySQL 8.4 in CI, plus deployment and accessibility documentation.",
    ],
    challenges: [
      "Preventing duplicate applications under concurrent requests by relying on a unique database constraint rather than a read-then-write check.",
      "Keeping employer permissions tied to server-side company membership so a crafted request cannot cross company boundaries.",
      "Separating recruitment data from the queue's own jobs table so background work never collides with domain data.",
    ],
    results: [
      "A feature suite covering registration, ownership, job lifecycle operations, withdrawals, duplicate applications, expired jobs, private resume access, interview isolation and cross-company isolation.",
      "Repository includes deployment, accessibility and user-guide documentation.",
    ],
    resultsNote:
      "No public usage metrics are claimed. The previously listed demo URL is not currently reachable, so it is not linked here.",
    linksNote: "Source code and setup instructions are public in the repository.",
  },
  {
    slug: "student-management-system",
    name: "Student Management System",
    category: "software",
    kind: "private",
    status: "Private project",
    featured: false,
    tagline: "University operations platform for academic and financial workflows",
    summary:
      "A university operations platform covering admissions, students, faculty, courses, attendance, grading, finance and reporting.",
    quickTake: {
      problem: "University teams ran admissions, attendance and results on spreadsheets and paper, making records hard to reconcile.",
      approach: "A role-based Laravel 12 and Vue 3 platform uniting student records, courses, attendance, grading and finance.",
      outcome: "Delivered as a private project. Source code stays private; this page intentionally stays at a high level.",
    },
    description:
      "CampusCore is a private student management system designed around the daily operations of a university — from admissions and student records to teaching, attendance, grading and finance. The source is private, so this case study stays at a high level.",
    stack: ["Laravel 12", "Vue 3", "PostgreSQL", "REST APIs"],
    repositoryUrl: null,
    demoUrl: null,
    image: {
      src: "/projects/campuscore.jpg",
      alt: "CampusCore academic dashboard showing student totals, faculty, departments, courses and financial overview cards.",
      width: 1265,
      height: 712,
    },
    problem:
      "University teams often rely on disconnected spreadsheets and paper forms for admissions, attendance and results, which makes records hard to reconcile and reporting slow.",
    solution:
      "A role-based platform that gives administrators, faculty and finance teams a shared source of truth: student records, courses and classes, attendance, grading, fee tracking and reports in one system.",
    architecture: {
      overview:
        "A Vue 3 administration interface backed by a Laravel 12 application and PostgreSQL data store, organised around academic and financial modules.",
      layers: [
        {
          title: "Interface",
          description: "A Vue 3 administrative workspace with role-aware navigation.",
          components: ["Admin dashboard", "Student & faculty records", "Role-based access"],
        },
        {
          title: "Application",
          description: "Laravel 12 modules for day-to-day university operations.",
          components: ["Admissions", "Courses & classes", "Attendance", "Grading", "Finance", "Reports"],
        },
        {
          title: "Data",
          description: "Relational academic and financial records in PostgreSQL.",
          components: ["PostgreSQL", "Students, enrolment & staff records", "Fees & outstanding balances"],
        },
      ],
    },
    implementation: [
      "Role-based access for administrators, faculty and operational staff.",
      "Student lifecycle: admissions, profiles, enrolment and department/course assignment.",
      "Academic workflows: classes, attendance and grading.",
      "Finance views for fees and outstanding balances alongside operational reports.",
      "Relational data modelling in PostgreSQL for integrity across academic and financial records.",
    ],
    challenges: [
      "Balancing flexible academic workflows with strict data integrity in a single schema.",
      "Designing role-aware screens so each team sees the actions relevant to its responsibilities.",
      "Keeping financial balances consistent with student and course records.",
    ],
    results: [
      "A working multi-module campus management platform delivered as a private project.",
      "Source code and real data are not public; this page intentionally describes the system only at a high level.",
    ],
    resultsNote: "Private project — no usage metrics, institutional names or personal data are published.",
    linksNote: "Repository and demo are not publicly available for this private project.",
  },
  {
    slug: "aws-data-pipeline-lab",
    name: "AWS Data Pipeline Lab",
    category: "data",
    kind: "learning",
    status: "Learning build · In progress",
    featured: false,
    tagline: "An end-to-end batch pipeline learning build on AWS",
    summary:
      "A learning build that lands sample data in Amazon S3, catalogues and transforms it with AWS Glue, and queries the curated layer with Amazon Athena.",
    quickTake: {
      problem: "I learn data engineering best by owning a pipeline end to end: raw files in, clean partitioned tables out.",
      approach: "S3 raw and curated zones, Glue crawlers and jobs for transformation, and Athena for SQL — with Terraform as the goal.",
      outcome: "Learning build in progress. No production workloads or metrics are claimed; notes are published as milestones land.",
    },
    description:
      "A hands-on data engineering lab documenting my transition into AWS data engineering. The goal is to build a small end-to-end batch pipeline and write honestly about every decision, failure and cost.",
    stack: ["Amazon S3", "AWS Glue", "Amazon Athena", "AWS Lambda", "Python", "SQL", "Terraform"],
    repositoryUrl: null,
    demoUrl: null,
    image: null,
    problem:
      "Data engineering is best learned by owning a pipeline end to end: landing raw files, cataloguing them, cleaning and partitioning the data, and making it queryable without losing reproducibility.",
    solution:
      "A serverless batch pipeline on AWS: raw files land in Amazon S3, AWS Glue builds the catalogue and transforms data into a curated layer, and Amazon Athena provides SQL access for analysis — with Terraform as the goal for repeatable infrastructure.",
    architecture: {
      overview:
        "Planned learning architecture. Components are being built incrementally; nothing here represents production traffic or a finished system.",
      layers: [
        {
          title: "Ingestion",
          description: "Raw files land in a dedicated S3 zone before any transformation.",
          components: ["Raw landing zone (Amazon S3)", "Ingest script / Lambda (planned)"],
        },
        {
          title: "Catalogue & transform",
          description: "Glue catalogs the schema and transforms raw data into a curated, partitioned layer.",
          components: ["AWS Glue Crawler", "AWS Glue jobs with PySpark (planned)", "Curated S3 layer with partitioning"],
        },
        {
          title: "Serve & observe",
          description: "SQL access for analysis with cost and quality checks.",
          components: ["Amazon Athena SQL", "Partition & bytes-scanned checks", "CloudWatch logs"],
        },
      ],
    },
    implementation: [
      "Define raw, curated and consumption zones in Amazon S3 with lifecycle and partitioning notes.",
      "Configure a Glue crawler to register schemas and a Glue job to clean and transform sample data.",
      "Query the curated layer with Athena and measure bytes scanned to reason about cost.",
      "Rebuild the infrastructure from code with Terraform and document each step as a blog article.",
    ],
    challenges: [
      "Avoiding small-file and over-partitioning pitfalls while learning partitioning strategy.",
      "Understanding Glue and Athena data types, catalogue updates and query cost drivers.",
      "Keeping the lab reproducible on a personal budget with a clear teardown path.",
    ],
    results: [
      "Learning build in progress — no production workloads, SLAs or performance claims.",
      "Outputs will be documented in the engineering blog, and the repository will be linked once published.",
    ],
    resultsNote: "Learning build. Metrics are intentionally absent because nothing is deployed in production.",
    linksNote: "Repository and write-ups will be linked as milestones complete.",
  },
  {
    slug: "aws-terraform-baseline",
    name: "AWS Terraform Baseline",
    category: "cloud",
    kind: "learning",
    status: "Learning build · Planned",
    featured: false,
    tagline: "Infrastructure as code foundations for a small AWS environment",
    summary:
      "A learning project to define a small AWS environment as code — networking, compute, storage, IAM and CI-based deployment checks with Terraform.",
    quickTake: {
      problem: "Clicking cloud resources together in a console does not teach reproducible, reviewable infrastructure.",
      approach: "A small Terraform baseline: VPC, public and private subnets, IAM, EC2 and S3 — with plan checks in CI.",
      outcome: "Planned learning build for the 2027 cloud phase. Nothing is deployed or claimed yet.",
    },
    description:
      "A cloud engineering learning project focused on infrastructure as code. The aim is to build the reflexes professional cloud work requires: reproducible environments, least-privilege IAM, state management and safe change previews.",
    stack: ["AWS", "Terraform", "Docker", "GitHub Actions", "Linux"],
    repositoryUrl: null,
    demoUrl: null,
    image: null,
    problem:
      "Clicking resources together in a console does not teach how real cloud environments stay reproducible and reviewable. The gap between “it runs” and “it can be recreated and audited” is exactly where infrastructure as code matters.",
    solution:
      "A Terraform-managed baseline for a small AWS environment: a VPC with public and private subnets, security groups, a compute host, S3 storage with least-privilege access and IAM roles — with plan/apply checks in CI and a documented teardown path.",
    architecture: {
      overview:
        "Planned learning architecture — a deliberately small environment built to practise infrastructure as code, not a production reference design.",
      layers: [
        {
          title: "Delivery",
          description: "Infrastructure defined in Terraform and reviewed before it is applied.",
          components: ["Terraform modules", "Remote state with locking (planned)", "GitHub Actions plan checks"],
        },
        {
          title: "AWS foundation",
          description: "A minimal, least-privilege network and identity baseline.",
          components: ["VPC, public & private subnets", "Security groups", "IAM roles & policies"],
        },
        {
          title: "Workloads & observability",
          description: "A single workload host and basic operational visibility.",
          components: ["EC2 / container host", "Amazon S3 storage", "CloudWatch logs"],
        },
      ],
    },
    implementation: [
      "Model networking, IAM, compute and storage as reusable Terraform modules.",
      "Store state remotely with locking and separate environments.",
      "Run terraform fmt, validate and plan on pull requests through CI.",
      "Add a Linux host bootstrap for running a containerised application.",
      "Document cost, teardown and architecture decisions in the blog.",
    ],
    challenges: [
      "Designing IAM policies that are genuinely least-privilege without blocking the workflow.",
      "Managing Terraform state safely and understanding drift between code and reality.",
      "Keeping the environment cheap enough to rebuild from scratch during practice.",
    ],
    results: [
      "Learning build — no production deployment, uptime or cost metrics are claimed.",
      "Architecture decisions and the repository will be linked as milestones complete.",
    ],
    resultsNote: "Learning build planned for the 2027 cloud foundation phase of the roadmap.",
    linksNote: "Repository and write-ups will be linked as milestones complete.",
  },
];

export type ProjectFilter = "all" | ProjectCategory;

export function filterProjects(list: readonly Project[], filter: ProjectFilter): Project[] {
  if (filter === "all") return [...list];
  return list.filter((project) => project.category === filter);
}

export function getFeaturedProjects(list: readonly Project[] = projects, limit = 3): Project[] {
  return list.filter((project) => project.featured).slice(0, limit);
}

export function getProjectBySlug(slug: string, list: readonly Project[] = projects): Project | undefined {
  return list.find((project) => project.slug === slug);
}

export function getProjectCategoryLabel(category: ProjectCategory): string {
  return projectCategories.find((item) => item.id === category)?.label ?? category;
}

export function countProjectsByCategory(list: readonly Project[] = projects): Record<ProjectFilter, number> {
  const counts: Record<ProjectFilter, number> = {
    all: list.length,
    software: 0,
    cloud: 0,
    data: 0,
  };
  for (const project of list) {
    counts[project.category] += 1;
  }
  return counts;
}

export function getAdjacentProjects(slug: string, list: readonly Project[] = projects): {
  previous: Project | null;
  next: Project | null;
} {
  const index = list.findIndex((project) => project.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: list[index - 1] ?? null,
    next: list[index + 1] ?? null,
  };
}
