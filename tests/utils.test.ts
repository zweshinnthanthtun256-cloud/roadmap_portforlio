import { describe, expect, it } from "vitest";
import { absoluteUrl, cn, formatDate, slugify } from "@/lib/utils";
import {
  countSkillsByLevel,
  getSkillsByLevel,
  skillCategories,
  skillLevels,
  type SkillCategory,
  type SkillLevel,
} from "@/lib/skills";

describe("cn", () => {
  it("merges class names and resolves Tailwind conflicts", () => {
    expect(cn("px-2 py-1", "px-4")).toBe("py-1 px-4");
    expect(cn("text-sm", false && "hidden", undefined, "font-medium")).toBe("text-sm font-medium");
  });
});

describe("slugify", () => {
  it("creates URL-safe slugs", () => {
    expect(slugify("Tenant Isolation in a Multi-Tenant Laravel CRM!")).toBe(
      "tenant-isolation-in-a-multi-tenant-laravel-crm",
    );
    expect(slugify("  Hello   World  ")).toBe("hello-world");
    expect(slugify("C++ & C#")).toBe("c-c");
  });
});

describe("formatDate", () => {
  it("formats ISO dates in UTC without off-by-one shifts", () => {
    expect(formatDate("2026-12-10", "long")).toBe("December 10, 2026");
    expect(formatDate("2026-01-01", "long")).toBe("January 1, 2026");
  });

  it("supports a short month style", () => {
    expect(formatDate("2026-09-29", "short")).toBe("Sep 29, 2026");
  });

  it("returns the original string for invalid input", () => {
    expect(formatDate("not-a-date")).toBe("not-a-date");
  });
});

describe("absoluteUrl", () => {
  it("joins origins and paths without duplicate slashes", () => {
    expect(absoluteUrl("https://example.com/", "/projects")).toBe("https://example.com/projects");
    expect(absoluteUrl("https://example.com", "blog/post")).toBe("https://example.com/blog/post");
  });
});

describe("skills data", () => {
  const allSkills = skillCategories.flatMap((category) => category.skills);

  it("defines the three honest levels", () => {
    expect(Object.keys(skillLevels).sort()).toEqual(["learning", "practicing", "professional"]);
  });

  it("has unique skill names across categories", () => {
    const names = allSkills.map((skill) => skill.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it("assigns a valid level and a note to every skill", () => {
    for (const skill of allSkills) {
      expect(Object.keys(skillLevels)).toContain(skill.level);
      expect(skill.note.length).toBeGreaterThan(10);
    }
  });

  it("keeps core production technologies at professional level", () => {
    const professional = getSkillsByLevel("professional").map((skill) => skill.name);
    expect(professional).toEqual(
      expect.arrayContaining(["PHP", "Laravel", "Vue.js", "REST APIs", "MySQL", "Linux", "GitLab CI/CD"]),
    );
  });

  it("does not mark learning technologies as professional", () => {
    const professional = new Set(getSkillsByLevel("professional").map((skill) => skill.name));
    for (const learningTech of ["AWS", "Docker", "Terraform", "Python", "Apache Spark", "Apache Airflow"]) {
      expect(professional.has(learningTech)).toBe(false);
    }
  });

  it("counts skills per level within a category", () => {
    const sample: SkillCategory = {
      ...skillCategories[0]!,
      skills: [
        { name: "A", level: "professional", note: "Note for A." },
        { name: "B", level: "professional", note: "Note for B." },
        { name: "C", level: "practicing", note: "Note for C." },
        { name: "D", level: "learning", note: "Note for D." },
      ],
    };
    const levels: SkillLevel[] = ["professional", "practicing", "learning"];
    expect(levels.map((level) => countSkillsByLevel(sample, level))).toEqual([2, 1, 1]);
  });
});
