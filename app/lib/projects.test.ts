import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { PROJECTS } from "../data/projects";
import { getAllProjects, getProjectBySlug } from "./projects";

describe("project data", () => {
  it("has at least one project", () => {
    expect(PROJECTS.length).toBeGreaterThan(0);
  });

  it("uses unique, URL-safe slugs", () => {
    const slugs = PROJECTS.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
  });

  it("fills every required field", () => {
    for (const project of PROJECTS) {
      for (const field of ["title", "summary", "description", "role", "year"] as const) {
        expect(project[field].trim(), `${project.slug}.${field}`).not.toBe("");
      }
    }
  });
});

describe("project images", () => {
  it("point to files that exist in public/", () => {
    for (const project of PROJECTS) {
      if (!project.image) continue;
      expect(project.image, project.slug).toMatch(/^\/[a-z0-9/_.-]+$/);
      expect(existsSync(join(process.cwd(), "public", project.image)), project.image).toBe(true);
    }
  });
});

describe("getAllProjects", () => {
  it("returns every project with featured ones first", async () => {
    const projects = await getAllProjects();
    expect(projects).toHaveLength(PROJECTS.length);

    const firstNonFeatured = projects.findIndex((project) => !project.featured);
    if (firstNonFeatured !== -1) {
      expect(projects.slice(firstNonFeatured).some((project) => project.featured)).toBe(false);
    }
  });
});

describe("getProjectBySlug", () => {
  it("returns the project for a known slug", async () => {
    const [first] = PROJECTS;
    expect(await getProjectBySlug(first.slug)).toEqual(first);
  });

  it("returns undefined for an unknown slug", async () => {
    expect(await getProjectBySlug("does-not-exist")).toBeUndefined();
  });
});
