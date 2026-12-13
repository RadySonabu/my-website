import { afterEach, describe, expect, it, vi, beforeEach } from "vitest";

vi.mock("./redis", () => ({
  redis: { get: vi.fn() },
  isRedisConfigured: vi.fn(),
}));

import { isRedisConfigured, redis } from "./redis";
import { getAllProjects, getProjectBySlug } from "./projects";

const mockGet = vi.mocked(redis.get);
const mockIsRedisConfigured = vi.mocked(isRedisConfigured);

beforeEach(() => {
  mockGet.mockReset();
  mockIsRedisConfigured.mockReset();
  mockIsRedisConfigured.mockReturnValue(true);
  vi.stubEnv("VERCEL", "");
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("when Redis is not configured", () => {
  beforeEach(() => {
    mockIsRedisConfigured.mockReturnValue(false);
    vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  it("getAllProjects returns an empty array without calling Redis", async () => {
    expect(await getAllProjects()).toEqual([]);
    expect(mockGet).not.toHaveBeenCalled();
  });

  it("getProjectBySlug returns undefined without calling Redis", async () => {
    expect(await getProjectBySlug("one")).toBeUndefined();
    expect(mockGet).not.toHaveBeenCalled();
  });

  it("throws on Vercel instead of returning nothing", async () => {
    vi.stubEnv("VERCEL", "1");
    await expect(getAllProjects()).rejects.toThrow(/Redis is not configured/);
    await expect(getProjectBySlug("one")).rejects.toThrow(/Redis is not configured/);
    expect(mockGet).not.toHaveBeenCalled();
  });
});

describe("getAllProjects", () => {
  it("returns an empty array when the index is missing", async () => {
    mockGet.mockResolvedValueOnce(null);
    expect(await getAllProjects()).toEqual([]);
  });

  it("returns an empty array when the index is empty", async () => {
    mockGet.mockResolvedValueOnce([]);
    expect(await getAllProjects()).toEqual([]);
  });

  it("returns all projects listed in the index", async () => {
    const projectOne = {
      slug: "one",
      title: "One",
      summary: "",
      description: "",
      techStack: [],
      role: "",
      year: "",
      featured: false,
    };
    const projectTwo = {
      slug: "two",
      title: "Two",
      summary: "",
      description: "",
      techStack: [],
      role: "",
      year: "",
      featured: false,
    };

    mockGet
      .mockResolvedValueOnce(["one", "two"])
      .mockResolvedValueOnce(projectOne)
      .mockResolvedValueOnce(projectTwo);

    expect(await getAllProjects()).toEqual([projectOne, projectTwo]);
  });
});

describe("getProjectBySlug", () => {
  it("returns the project for a known slug", async () => {
    const project = {
      slug: "one",
      title: "One",
      summary: "",
      description: "",
      techStack: [],
      role: "",
      year: "",
      featured: false,
    };
    mockGet.mockResolvedValueOnce(project);

    expect(await getProjectBySlug("one")).toEqual(project);
  });

  it("returns undefined for a missing slug", async () => {
    mockGet.mockResolvedValueOnce(null);
    expect(await getProjectBySlug("does-not-exist")).toBeUndefined();
  });
});
