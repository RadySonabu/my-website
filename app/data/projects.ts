import type { Project } from "../lib/projects";

// Edit this list to change the projects on the site; every push to main redeploys it.
export const PROJECTS: Project[] = [
  {
    slug: "pam",
    title: "PaM: AI Thesis Maker",
    summary:
      "An AI-assisted app that helps researchers write a thesis or research paper with ease.",
    description:
      "PaM helps students and researchers get from idea to finished paper faster. It uses AI to help generate and structure a thesis or research paper, so writers spend less time staring at a blank page and more time on the research itself.",
    techStack: ["Mobile", "Python", "AI / LLM"],
    role: "End-to-end development (design, mobile app, backend, AI)",
    year: "2026",
    featured: true,
  },
  {
    slug: "cam",
    title: "Cam: Beginner-Friendly Camera App",
    summary:
      "A camera app that makes capturing photos and videos simple for beginners.",
    description:
      "Cam takes the guesswork out of shooting photos and videos for people who are just starting out. Instead of wrestling with settings, beginners get a streamlined capture process, so they can focus on the moment and come away with shots they're happy with.",
    techStack: ["Mobile"],
    role: "End-to-end development (design, mobile app, backend, AI)",
    year: "2026",
    featured: false,
  },
  {
    slug: "finn",
    title: "Finn: Personal Budget Tracker",
    summary:
      "A personal budget tracker that builds everyday financial literacy.",
    description:
      "Finn helps people see where their money goes and understand their finances. By making budgeting simple enough to become a daily habit, it builds the financial literacy people need to make better money decisions.",
    techStack: ["Mobile"],
    role: "End-to-end development (design, mobile app, backend, AI)",
    year: "2026",
    featured: false,
  },
];
