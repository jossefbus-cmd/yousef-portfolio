"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { useLocalization } from "../../../core/localization/LocalizationProvider";
import { ArrowIcon } from "../../../core/ui/ArrowIcon";
import { listProjects } from "../data/projectCatalog";
import { ProjectArtwork } from "./ProjectArtwork";

export function ProjectsShowcase() {
  const router = useRouter();
  const { t } = useLocalization("projects");
  const { t: homeT } = useLocalization("home");
  const projects = listProjects();
  const navigationTimer = useRef<number | null>(null);
  const [enteringSlug, setEnteringSlug] = useState<string | null>(null);

  useEffect(() => {
    projects.forEach((project) => router.prefetch(`/projects/${project.slug}`));
    return () => {
      if (navigationTimer.current) window.clearTimeout(navigationTimer.current);
    };
  }, [projects, router]);

  function openProject(event: MouseEvent<HTMLAnchorElement>, slug: string) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    event.preventDefault();
    setEnteringSlug(slug);
    navigationTimer.current = window.setTimeout(() => {
      router.push(`/projects/${slug}`);
    }, 620);
  }

  return (
    <section className="projects-showcase" id="work" aria-labelledby="projects-title">
      <div className="projects-showcase__heading">
        <p className="section-kicker">{t("showcase_kicker")}</p>
        <h2 id="projects-title">{t("showcase_title")}</h2>
        <p>{t("showcase_description")}</p>
      </div>

      <div className="holo-project-grid">
        {projects.map((project, index) => {
          const title = t(`${project.slug}_title`);
          const style = {
            "--project-accent": project.accent,
            "--project-accent-alt": project.accentAlt,
            "--card-index": index,
          } as CSSProperties;

          return (
            <Link
              aria-label={`${title} — ${t("open_project_label")}`}
              className="holo-project-card"
              href={`/projects/${project.slug}`}
              key={project.slug}
              onClick={(event) => openProject(event, project.slug)}
              style={style}
            >
              <span className="holo-project-card__beam" aria-hidden="true" />
              <div className="holo-project-card__projection" aria-hidden="true">
                <ProjectArtwork project={project} />
                <strong>{title}</strong>
                <i>{t("preview_label")}</i>
              </div>

              <div className="holo-project-card__rotor">
                <article className="holo-project-card__face holo-project-card__front">
                  <span className="holo-project-card__meta">
                    <i>{t(`${project.slug}_category`)}</i>
                    <b>{project.year}</b>
                  </span>
                  <ProjectArtwork project={project} />
                  <span className="holo-project-card__copy">
                    <strong>{title}</strong>
                    <small>{t(`${project.slug}_stack`)}</small>
                  </span>
                </article>

                <article className="holo-project-card__face holo-project-card__back">
                  <span className="holo-project-card__scan" aria-hidden="true" />
                  <small>{t("card_back_label")}</small>
                  <strong>{title}</strong>
                  <p>{t(`${project.slug}_summary`)}</p>
                  <span className="holo-project-card__open">
                    {t("open_project_label")}
                    <ArrowIcon direction="up-right" />
                  </span>
                </article>
              </div>
            </Link>
          );
        })}
      </div>

      <a className="projects-showcase__about" href="#about">
        <span>{homeT("about_cta")}</span>
        <ArrowIcon direction="down" />
      </a>

      <div
        aria-live="polite"
        className={`hologram-entry${enteringSlug ? " is-active" : ""}`}
      >
        <span aria-hidden="true" />
        <i aria-hidden="true" />
        <strong>
          {enteringSlug
            ? `${t("hologram_entering")} ${t(`${enteringSlug}_title`)}`
            : ""}
        </strong>
      </div>
    </section>
  );
}
