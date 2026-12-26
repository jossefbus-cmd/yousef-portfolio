import type { Project } from "../domain/Project";

export function ProjectArtwork({ project }: { project: Project }) {
  const visual = ({ health: "mobile", hotel: "map", store: "property", ledger: "dashboard", trade: "dashboard", restaurant: "mobile" } as const)[project.visual];
  return (
    <div className={`project-art project-art--${visual} project-art--${project.visual}`} aria-hidden="true">
      <div className="project-art__browser">
        <div className="project-art__toolbar"><i /><i /><i /></div>
        <div className="project-art__canvas">
          <i /><i /><i /><i /><i />
        </div>
      </div>
      <div className="project-art__device">
        <i className="project-art__notch" />
        <div className="project-art__screen"><i /><i /><i /></div>
      </div>
      <div className="project-art__token">{project.year}</div>
    </div>
  );
}
