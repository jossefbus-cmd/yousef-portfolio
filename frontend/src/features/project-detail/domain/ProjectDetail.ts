import type { Project } from "../../projects/integration";

export type DetailProject = Project;
export type ProjectDetail = { project: DetailProject; nextProject: DetailProject; };
