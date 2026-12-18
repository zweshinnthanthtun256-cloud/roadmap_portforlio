import { ArticlesSection } from "@/components/home/articles-section";
import { ContactSection } from "@/components/home/contact-section";
import { ExperienceSection } from "@/components/home/experience-section";
import { ExpertiseSection } from "@/components/home/expertise-section";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { Hero } from "@/components/home/hero";
import { IntroSection } from "@/components/home/intro-section";
import { JourneySection } from "@/components/home/journey-section";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = createMetadata({
  title: `${siteConfig.name} — Full-Stack Developer, Cloud & Data Engineering`,
  description: siteConfig.description,
  path: "/",
  absoluteTitle: true,
});

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  alternateName: siteConfig.brand,
  url: siteConfig.url,
  jobTitle: "Full-Stack Developer",
  description: siteConfig.description,
  email: `mailto:${siteConfig.email}`,
  worksFor: { "@type": "Organization", name: "AYA Bank" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "West Yangon Technological University" },
    { "@type": "EducationalOrganization", name: "Government Technical Institute" },
  ],
  address: { "@type": "PostalAddress", addressLocality: "Yangon", addressCountry: "MM" },
  sameAs: [siteConfig.links.github, siteConfig.links.linkedin],
  knowsAbout: [
    "Laravel",
    "PHP",
    "Vue.js",
    "REST APIs",
    "MySQL",
    "Linux",
    "GitLab CI/CD",
    "AWS",
    "Docker",
    "Terraform",
    "Python",
    "SQL",
    "Apache Spark",
    "AWS Glue",
    "Amazon Athena",
    "Amazon Redshift",
    "Apache Airflow",
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // Static, build-time object — no user input is interpolated.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Hero />
      <IntroSection />
      <ExpertiseSection />
      <ExperienceSection />
      <FeaturedProjects />
      <JourneySection />
      <ArticlesSection />
      <ContactSection />
    </>
  );
}
