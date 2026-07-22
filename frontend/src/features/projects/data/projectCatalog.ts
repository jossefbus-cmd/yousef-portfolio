import type { Project } from "../domain/Project";

const projectCatalog: Project[] = [
  {
    slug: "nabd",
    year: "2026",
    accent: "#ff9d83",
    accentAlt: "#ff72a9",
    visual: "mobile",
  },
  {
    slug: "atlas",
    year: "2026",
    accent: "#74c8ff",
    accentAlt: "#7e6fff",
    visual: "map",
  },
  {
    slug: "flowdesk",
    year: "2025",
    accent: "#b5ffb0",
    accentAlt: "#3bd6b2",
    visual: "dashboard",
  },
  {
    slug: "sakan",
    year: "2025",
    accent: "#ffd36e",
    accentAlt: "#ff8f5f",
    visual: "property",
  },
];

export function listProjects() {
  return projectCatalog;
}

export function findProject(slug: string) {
  return projectCatalog.find((project) => project.slug === slug);
}
