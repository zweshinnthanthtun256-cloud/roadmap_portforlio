export type SkillLevel = "professional" | "practicing" | "learning";

export type Skill = {
  name: string;
  level: SkillLevel;
  note: string;
};

export type SkillCategoryId = "software" | "database" | "cloud" | "data";

export type SkillCategory = {
  id: SkillCategoryId;
  title: string;
  icon: "code" | "database" | "cloud" | "data";
  description: string;
  skills: readonly Skill[];
};

export const skillLevels: Record<
  SkillLevel,
  { label: string; shortLabel: string; description: string }
> = {
  professional: {
    label: "Professional Experience",
    shortLabel: "Professional",
    description: "Used in production work and day-to-day delivery at AYA Bank.",
  },
  practicing: {
    label: "Practicing",
    shortLabel: "Practicing",
    description: "Used in projects or study with growing depth — not claimed as production expertise.",
  },
  learning: {
    label: "Currently Learning",
    shortLabel: "Learning",
    description: "Actively studying and building foundations. No professional experience claimed.",
  },
};

export const skillCategories: readonly SkillCategory[] = [
  {
    id: "software",
    title: "Software Engineering",
    icon: "code",
    description: "Building and maintaining database-driven applications end to end.",
    skills: [
      {
        name: "PHP",
        level: "professional",
        note: "Production application development at AYA Bank.",
      },
      {
        name: "Laravel",
        level: "professional",
        note: "Feature development, version upgrades, maintenance and security improvements.",
      },
      {
        name: "Vue.js",
        level: "professional",
        note: "Front-end features for production applications.",
      },
      {
        name: "REST APIs",
        level: "professional",
        note: "Backend API development, authentication and business logic.",
      },
      {
        name: "React",
        level: "practicing",
        note: "Project work in this portfolio and side builds; deepening component and state design.",
      },
      {
        name: "TypeScript",
        level: "learning",
        note: "Studying strict typing and applying it to this portfolio's codebase.",
      },
    ],
  },
  {
    id: "database",
    title: "Database",
    icon: "database",
    description: "Modelling, querying and protecting relational data.",
    skills: [
      {
        name: "MySQL",
        level: "professional",
        note: "Primary database for production Laravel applications.",
      },
      {
        name: "PostgreSQL",
        level: "practicing",
        note: "Used in project work and relational modelling practice.",
      },
      {
        name: "SQL",
        level: "practicing",
        note: "Joins, aggregations and query reasoning; deepening analytics SQL for data engineering.",
      },
    ],
  },
  {
    id: "cloud",
    title: "Cloud Engineering",
    icon: "cloud",
    description: "Operating software and building towards infrastructure as code on AWS.",
    skills: [
      {
        name: "Linux",
        level: "professional",
        note: "Server deployment, operations and troubleshooting.",
      },
      {
        name: "GitLab CI/CD",
        level: "professional",
        note: "Pipeline usage in day-to-day delivery work.",
      },
      {
        name: "GitHub Actions",
        level: "practicing",
        note: "CI workflows for personal projects and study builds.",
      },
      {
        name: "AWS",
        level: "learning",
        note: "Building cloud fundamentals with a 2027 foundation target.",
      },
      {
        name: "Docker",
        level: "learning",
        note: "Containerising project environments and learning image fundamentals.",
      },
      {
        name: "Terraform",
        level: "learning",
        note: "Studying infrastructure as code and reproducible environments.",
      },
    ],
  },
  {
    id: "data",
    title: "Data Engineering",
    icon: "data",
    description: "A structured learning path toward AWS cloud data engineering.",
    skills: [
      { name: "Python", level: "learning", note: "Core language for automation and data work." },
      { name: "Apache Spark", level: "learning", note: "Distributed data processing fundamentals." },
      { name: "PySpark", level: "learning", note: "Applying Spark transformations with Python." },
      { name: "AWS Glue", level: "learning", note: "Serverless ETL and data catalogue services." },
      { name: "Amazon S3", level: "learning", note: "Object storage, layout and lifecycle basics." },
      { name: "Amazon Athena", level: "learning", note: "Serverless SQL queries over S3 data." },
      { name: "Amazon Redshift", level: "learning", note: "Cloud data warehousing and modelling." },
      { name: "Apache Airflow", level: "learning", note: "Workflow orchestration and DAG fundamentals." },
    ],
  },
];

export function getSkillsByLevel(level: SkillLevel): Skill[] {
  return skillCategories.flatMap((category) => category.skills.filter((skill) => skill.level === level));
}

export function countSkillsByLevel(category: SkillCategory, level: SkillLevel): number {
  return category.skills.filter((skill) => skill.level === level).length;
}
