import type { Project } from "./projects";

/** The one public address of the site. Search engines are pointed here. */
export const SITE_URL = "https://www.ubanox.com";

export const SITE_TITLE = "Ubanox - AI Solutions Company, Metro Manila, PH";

export const SITE_DESCRIPTION =
  "Ubanox is an AI solutions company in Metro Manila, Philippines, building custom software, LLM integrations, and automation for businesses.";

export function buildSitemapEntries(baseUrl: string, projects: Project[]) {
  const staticRoutes = ["/"];
  const projectRoutes = projects.map((project) => `/projects/${project.slug}`);

  return [...staticRoutes, ...projectRoutes].map((path) => ({
    url: `${baseUrl}${path}`,
  }));
}
