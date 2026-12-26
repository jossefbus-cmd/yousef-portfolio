import { ProjectArtwork } from "../../projects/integration";
import type { DetailProject } from "../domain/ProjectDetail";

export function DetailArtwork({ project }: { project: DetailProject }) {
  return (
    <div className="detail-art" style={{ "--project-accent": project.accent, "--project-accent-alt": project.accentAlt } as React.CSSProperties}>
      <ProjectArtwork project={project} />
    </div>
  );
}
