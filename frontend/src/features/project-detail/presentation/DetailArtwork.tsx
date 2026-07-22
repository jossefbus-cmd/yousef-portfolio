import type { DetailProject } from "../domain/ProjectDetail";

export function DetailArtwork({ project }: { project: DetailProject }) {
  return (
    <div
      className={`detail-art detail-art--${project.visual}`}
      style={{
        "--project-accent": project.accent,
        "--project-accent-alt": project.accentAlt,
      } as React.CSSProperties}
      aria-hidden="true"
    >
      <div className="detail-art__orb" />
      <div className="detail-art__window detail-art__window--wide">
        <div><i /><i /><i /></div>
        <span /><span /><span /><span />
      </div>
      <div className="detail-art__window detail-art__window--phone">
        <i /><span /><span /><span />
      </div>
      <strong>{project.year}</strong>
    </div>
  );
}
