import {
  getPublicProjectBySlug,
  listPublicProjects,
  type Project,
} from "../../projects/integration";
import type { DetailProject, ProjectDetail } from "../domain/ProjectDetail";

function throughBridge(project: Project): DetailProject {
  return {
    slug: project.slug,
    year: project.year,
    accent: project.accent,
    accentAlt: project.accentAlt,
    visual: project.visual,
  };
}

export function getProjectDetail(slug: string): ProjectDetail | undefined {
  const project = getPublicProjectBySlug(slug);
  if (!project) return undefined;

  const projects = listPublicProjects();
  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return { project: throughBridge(project), nextProject: throughBridge(nextProject) };
}
