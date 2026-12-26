import { getPublicProjectBySlug, listPublicProjects, type Project } from "../../projects/integration";
import type { DetailProject, ProjectDetail } from "../domain/ProjectDetail";

function throughBridge(project: Project): DetailProject { return { ...project }; }

export function getProjectDetail(slug: string): ProjectDetail | undefined {
  const project = getPublicProjectBySlug(slug);
  if (!project) return undefined;
  const projects = listPublicProjects();
  const index = projects.findIndex((item) => item.slug === project.slug);
  return { project: throughBridge(project), nextProject: throughBridge(projects[(index + 1) % projects.length]) };
}
