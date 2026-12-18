import { describe, expect, it } from "vitest";
import {
  countProjectsByCategory,
  filterProjects,
  getAdjacentProjects,
  getFeaturedProjects,
  getProjectBySlug,
  getProjectCategoryLabel,
  projectKinds,
  projects,
} from "@/lib/projects";

describe("projects data integrity", () => {
  it("has unique slugs", () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("only links to real GitHub repositories under the owner account", () => {
    for (const project of projects) {
      if (project.repositoryUrl) {
        expect(project.repositoryUrl).toMatch(
          /^https:\/\/github\.com\/zweshinnthanthtun256-cloud\/[A-Za-z0-9_.-]+$/,
        );
      }
      // No dead demo links are shipped.
      expect(project.demoUrl).toBeNull();
    }
  });

  it("provides screenshots for the completed portfolio and private projects", () => {
    const withImages = projects.filter((project) => project.image !== null).map((project) => project.slug);
    expect(withImages).toEqual([
      "coreflow-crm",
      "stockpilot",
      "jobsphere",
      "student-management-system",
    ]);
  });

  it("labels learning projects so they are never mistaken for production work", () => {
    const learning = projects.filter((project) => project.kind === "learning");
    expect(learning.length).toBeGreaterThanOrEqual(2);
    for (const project of learning) {
      expect(projectKinds[project.kind].isLearning).toBe(true);
      expect(project.repositoryUrl).toBeNull();
      expect(project.resultsNote.toLowerCase()).toContain("learning build");
    }
  });

  it("gives every project the case-study fields the detail page renders", () => {
    for (const project of projects) {
      expect(project.quickTake.problem.length).toBeGreaterThan(40);
      expect(project.quickTake.approach.length).toBeGreaterThan(40);
      expect(project.quickTake.outcome.length).toBeGreaterThan(40);
      expect(project.problem.length).toBeGreaterThan(40);
      expect(project.solution.length).toBeGreaterThan(40);
      expect(project.architecture.layers.length).toBeGreaterThanOrEqual(2);
      expect(project.implementation.length).toBeGreaterThan(0);
      expect(project.challenges.length).toBeGreaterThan(0);
      expect(project.results.length).toBeGreaterThan(0);
      expect(project.resultsNote.length).toBeGreaterThan(0);
      expect(project.linksNote.length).toBeGreaterThan(0);
    }
  });
});

describe("filterProjects", () => {
  it("returns all projects for the all filter", () => {
    expect(filterProjects(projects, "all")).toHaveLength(projects.length);
  });

  it("filters by category", () => {
    for (const category of ["software", "cloud", "data"] as const) {
      const filtered = filterProjects(projects, category);
      expect(filtered.length).toBeGreaterThan(0);
      expect(filtered.every((project) => project.category === category)).toBe(true);
    }
  });

  it("does not mutate the source list", () => {
    const before = projects.length;
    filterProjects(projects, "software");
    expect(projects).toHaveLength(before);
  });
});

describe("countProjectsByCategory", () => {
  it("returns counts that add up to the total", () => {
    const counts = countProjectsByCategory(projects);
    expect(counts.all).toBe(projects.length);
    expect(counts.software + counts.cloud + counts.data).toBe(counts.all);
  });
});

describe("getFeaturedProjects", () => {
  it("returns only featured projects up to the limit", () => {
    const featured = getFeaturedProjects(projects);
    expect(featured.length).toBeGreaterThan(0);
    expect(featured.length).toBeLessThanOrEqual(3);
    expect(featured.every((project) => project.featured)).toBe(true);
  });
});

describe("getProjectBySlug", () => {
  it("finds a project by slug", () => {
    expect(getProjectBySlug("coreflow-crm")?.name).toBe("CoreFlow CRM");
  });

  it("returns undefined for an unknown slug", () => {
    expect(getProjectBySlug("does-not-exist")).toBeUndefined();
  });
});

describe("getProjectCategoryLabel", () => {
  it("maps categories to readable labels", () => {
    expect(getProjectCategoryLabel("software")).toBe("Software Engineering");
    expect(getProjectCategoryLabel("cloud")).toBe("Cloud Engineering");
    expect(getProjectCategoryLabel("data")).toBe("Data Engineering");
  });
});

describe("getAdjacentProjects", () => {
  it("returns previous and next neighbours in order", () => {
    const { previous, next } = getAdjacentProjects("stockpilot", projects);
    expect(previous?.slug).toBe("coreflow-crm");
    expect(next?.slug).toBe("jobsphere");
  });

  it("returns null neighbours at the edges", () => {
    const first = projects[0]!;
    const last = projects[projects.length - 1]!;
    expect(getAdjacentProjects(first.slug, projects).previous).toBeNull();
    expect(getAdjacentProjects(last.slug, projects).next).toBeNull();
  });

  it("returns null pair for unknown slugs", () => {
    expect(getAdjacentProjects("missing", projects)).toEqual({ previous: null, next: null });
  });
});
