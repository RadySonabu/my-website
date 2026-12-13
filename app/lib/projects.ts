import { PROJECTS } from "../data/projects";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  techStack: string[];
  role: string;
  year: string;
  liveUrl?: string;
  repoUrl?: string;
  featured: boolean;
  /** Cover graphic served from /public, e.g. "/projects/pam.svg". */
  image?: string;
};

/** Featured projects first, otherwise in the order listed in app/data/projects.ts. */
export async function getAllProjects(): Promise<Project[]> {
  return [...PROJECTS].sort((a, b) => Number(b.featured) - Number(a.featured));
}

export async function getProjectBySlug(
  slug: string,
): Promise<Project | undefined> {
  return PROJECTS.find((project) => project.slug === slug);
}
