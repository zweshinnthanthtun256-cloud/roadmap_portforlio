export type EducationEntry = {
  qualification: string;
  institution: string;
  location?: string;
  period: string;
  status?: string;
  details?: string;
};

export type Certification = {
  name: string;
  issuer: string;
  note?: string;
};

export type LanguageSkill = {
  language: string;
  level: string;
};

export const education: readonly EducationEntry[] = [
  {
    qualification: "B.E. in Information Technology / Computer Engineering",
    institution: "West Yangon Technological University (WYTU)",
    location: "Yangon, Myanmar",
    period: "2025 — Present",
    status: "In progress",
    details:
      "Undergraduate engineering studies in information technology and computer engineering, running alongside full-time professional work.",
  },
  {
    qualification: "Diploma in Technical Studies",
    institution: "Government Technical Institute (GTI)",
    location: "Myanmar",
    period: "2022 — 2024",
    status: "Completed",
    details: "Technical foundation in computing, programming and web development.",
  },
];

export const certifications: readonly Certification[] = [
  { name: "Web Design Certificate", issuer: "IMCEITS" },
  { name: "JLPT N4", issuer: "Japan Foundation", note: "Japanese-Language Proficiency Test" },
];

export const languages: readonly LanguageSkill[] = [
  { language: "Burmese", level: "Native" },
  { language: "English", level: "Professional working proficiency" },
  { language: "Japanese", level: "JLPT N4 — basic proficiency" },
];

export const quickFacts: readonly { label: string; value: string }[] = [
  { label: "Location", value: "Yangon, Myanmar" },
  { label: "Current role", value: "Full-Stack Developer at AYA Bank" },
  { label: "Education", value: "B.E. IT / Computer Engineering, WYTU (in progress)" },
  { label: "Long-term focus", value: "AWS Cloud Data Engineering" },
  { label: "Languages", value: "Burmese, English, Japanese (N4)" },
];

export const technicalInterests: readonly { title: string; description: string }[] = [
  {
    title: "Cloud infrastructure on AWS",
    description:
      "Learning to design reliable, cost-aware environments with core AWS services, Linux operations, Docker and Terraform.",
  },
  {
    title: "Data engineering pipelines",
    description:
      "Building the foundations of batch data pipelines with Python, SQL, Apache Spark, AWS Glue, Amazon S3, Athena, Redshift and Apache Airflow.",
  },
  {
    title: "Modern full-stack TypeScript",
    description:
      "Strengthening React and TypeScript to pair production Laravel backends with well-typed, accessible front ends.",
  },
  {
    title: "Reliable delivery",
    description:
      "Improving how software reaches production: GitLab CI/CD, GitHub Actions, containerisation and clear deployment feedback loops.",
  },
];
