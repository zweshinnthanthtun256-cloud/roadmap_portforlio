export type JourneyPhase = {
  year: string;
  code: string;
  phase: string;
  title: string;
  summary: string;
  focus: string;
  milestones: readonly string[];
  technologies: readonly string[];
  outcome: string;
};

export const roadmapDisclaimer =
  "This is a professional development roadmap, not completed experience. Everything below the current-position card describes planned learning milestones and career steps.";

export const currentPosition = {
  year: "2026",
  label: "Current position",
  title: "Full-Stack Developer at AYA Bank — building the cloud foundation",
  summary:
    "Delivering production Laravel applications, learning Linux operations and CI/CD in practice, and studying React, TypeScript, AWS, Docker, Terraform, Python and SQL alongside the role.",
  strengths: ["PHP", "Laravel", "MySQL", "REST APIs", "Vue.js", "Linux", "GitLab CI/CD"],
} as const;

export const journeyPhases: readonly JourneyPhase[] = [
  {
    year: "2027",
    code: "PHASE_01",
    phase: "Foundation",
    title: "Full-Stack Developer + Cloud Foundation",
    summary:
      "Deepen full-stack delivery while building a solid, practical foundation in AWS and cloud operations.",
    focus: "Professional full-stack work + first cloud building blocks",
    milestones: [
      "Deepen TypeScript and React for well-typed, accessible interfaces",
      "Build strong Linux, networking and troubleshooting fundamentals",
      "Containerise local and project environments with Docker",
      "Start infrastructure as code with Terraform basics",
      "Learn core AWS services: IAM, EC2, VPC, S3 and CloudWatch",
      "Prepare for AWS Certified Cloud Practitioner as a learning checkpoint",
      "Deploy and document at least two cloud labs publicly",
    ],
    technologies: ["PHP", "Laravel", "React", "TypeScript", "Linux", "Docker", "Terraform", "AWS", "GitHub Actions"],
    outcome: "A confident full-stack engineer who can explain and operate the cloud basics behind the applications they build.",
  },
  {
    year: "2028",
    code: "PHASE_02",
    phase: "Transition",
    title: "Cloud Engineer + Data Engineering Foundation",
    summary:
      "Move from deploying applications to engineering cloud environments, and start building real data pipelines.",
    focus: "Infrastructure as code, cloud delivery + first data pipelines",
    milestones: [
      "Design and deploy multi-tier AWS environments with Terraform",
      "Practice containers and CI/CD deployment pipelines end to end",
      "Learn Python for automation and data processing",
      "Strengthen analytical SQL and dimensional modelling basics",
      "Build batch pipelines with Amazon S3, AWS Glue, Amazon Athena and PySpark",
      "Write first Apache Airflow DAGs for orchestration",
      "Study toward AWS Solutions Architect – Associate level knowledge",
    ],
    technologies: ["AWS", "Terraform", "Docker", "Python", "SQL", "AWS Glue", "Amazon S3", "Amazon Athena", "PySpark", "Apache Airflow"],
    outcome: "A cloud engineer with working infrastructure-as-code skills and a first portfolio of data pipelines.",
  },
  {
    year: "2029",
    code: "PHASE_03",
    phase: "Specialisation",
    title: "Professional Cloud Data Engineer",
    summary:
      "Specialise in designing and operating reliable, cost-aware cloud data platforms on AWS.",
    focus: "Production-grade data engineering on AWS",
    milestones: [
      "Design batch and streaming data pipelines as a core specialism",
      "Model warehouses in Amazon Redshift for analytical workloads",
      "Process data at scale with Apache Spark and PySpark",
      "Orchestrate dependable workflows with Apache Airflow and AWS scheduling services",
      "Apply data quality, governance, security and cost-optimisation practices",
      "Publish production-style data engineering case studies and technical articles",
      "Contribute to cloud data platforms in a professional team",
    ],
    technologies: ["AWS Glue", "Amazon Redshift", "Amazon S3", "Amazon Athena", "Apache Spark", "PySpark", "Apache Airflow", "Python", "SQL", "Terraform", "Docker"],
    outcome: "A cloud data engineer who can own a data platform from ingestion design to warehouse delivery.",
  },
];
