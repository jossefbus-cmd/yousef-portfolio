"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { useLocalization } from "../../../core/localization/LocalizationProvider";
import { listProjects } from "../data/projectCatalog";
import { ProjectArtwork } from "./ProjectArtwork";

export function ProjectsShowcase() {
  const { t } = useLocalization("projects");
  return (
    <section className="projects-showcase section-shell" id="work" aria-labelledby="projects-title">
      <header className="section-heading">
        <p className="section-kicker">{t("showcase_kicker")}</p>
        <h2 id="projects-title">{t("showcase_title")}</h2>
        <p>{t("showcase_description")}</p>
      </header>
      <div className="project-grid">
        {listProjects().map((project) => (
          <article className="project-card" key={project.slug} style={{ "--project-accent": project.accent, "--project-accent-alt": project.accentAlt } as CSSProperties}>
            <Link href={`/projects/${project.slug}`} className="project-card__link">
              <ProjectArtwork project={project} />
              <div className="project-card__copy">
                <div className="project-card__meta"><span>{t(`${project.slug}_category`)}</span><span className="status-label">{t(`${project.slug}_status`)}</span></div>
                <h3>{t(`${project.slug}_title`)}</h3>
                <p>{t(`${project.slug}_summary`)}</p>
                <small>{t(`${project.slug}_stack`)}</small>
                <span className="project-card__cta">{t("open_project_label")}</span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
