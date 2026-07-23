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
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(Math.min(1, projects.length - 1));
  const [isAdvancing, setIsAdvancing] = useState(false);
  const activeProject = projects[activeIndex] ?? projects[0];
  const hoveredProject = projects.find((project) => project.slug === hoveredSlug) ?? null;

  useEffect(() => {
    projects.forEach((project) => router.prefetch(`/projects/${project.slug}`));
    return () => {
      if (navigationTimer.current) window.clearTimeout(navigationTimer.current);
    };
  }, [projects, router]);

  useEffect(() => {
    if (
      hoveredSlug ||
      projects.length < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const interval = window.setInterval(() => {
      setIsAdvancing(true);
    }, 2000);

    return () => window.clearInterval(interval);
  }, [hoveredSlug, projects.length]);

  useEffect(() => {
    if (!isAdvancing || projects.length < 2) return;

    const transitionTimer = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % projects.length);
      setIsAdvancing(false);
    }, 720);

    return () => window.clearTimeout(transitionTimer);
  }, [isAdvancing, projects.length]);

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

      <div className="projects-showcase__frame">
        <div className="projects-showcase__frame-chrome" aria-hidden="true">
          <span>{t("showcase_frame_label")}</span>
          <i /><i /><i />
        </div>

        <div
          className={[
            "holo-project-grid",
            hoveredSlug ? "is-paused" : "",
            isAdvancing ? "is-advancing" : "",
          ].filter(Boolean).join(" ")}
          aria-label={t("showcase_title")}
        >
          {projects.map((project, index) => {
            const title = t(`${project.slug}_title`);
            const deckPosition = (index - activeIndex + projects.length) % projects.length;
            const positionClass = deckPosition === 0
              ? "is-current"
              : deckPosition === 1
                ? "is-next"
                : deckPosition === 2
                  ? "is-back"
                  : "is-tail";
            const style = {
              "--project-accent": project.accent,
              "--project-accent-alt": project.accentAlt,
            } as CSSProperties;

            return (
              <div
                aria-hidden="true"
                className={`holo-project-card ${positionClass}`}
                key={project.slug}
                style={style}
              >
                <article className="holo-project-card__surface">
                  <span className="holo-project-card__scan" aria-hidden="true" />
                  <span className="holo-project-card__meta">
                    <i>{t(`${project.slug}_category`)}</i>
                    <b>{project.year}</b>
                  </span>
                  <ProjectArtwork project={project} />
                  <span className="holo-project-card__copy">
                    <strong>{title}</strong>
                    <small>{t(`${project.slug}_stack`)}</small>
                    <p>{t(`${project.slug}_summary`)}</p>
                  </span>
                  <span className="holo-project-card__open">
                    {t("open_project_label")}
                    <ArrowIcon direction="up-right" />
                  </span>
                </article>
              </div>
            );
          })}

          {activeProject ? (
            <Link
              aria-label={`${t(`${activeProject.slug}_title`)} — ${t("open_project_label")}`}
              className="holo-project-hit-area"
              href={`/projects/${activeProject.slug}`}
              onBlur={() => setHoveredSlug(null)}
              onClick={(event) => openProject(event, activeProject.slug)}
              onFocus={() => setHoveredSlug(activeProject.slug)}
              onMouseEnter={() => setHoveredSlug(activeProject.slug)}
              onMouseLeave={() => setHoveredSlug(null)}
            />
          ) : null}
        </div>

        <div className="projects-showcase__frame-line" aria-hidden="true">
          {projects.map((project, index) => (
            <i className={index === activeIndex ? "is-current" : ""} key={project.slug} />
          ))}
        </div>
      </div>

      <div
        aria-hidden={!hoveredProject}
        className={`screen-hologram${hoveredProject ? " is-active" : ""}`}
      >
        {hoveredProject ? (
          <div
            className="screen-hologram__panel"
            style={{
              "--project-accent": hoveredProject.accent,
              "--project-accent-alt": hoveredProject.accentAlt,
            } as CSSProperties}
          >
            <span className="screen-hologram__scan" aria-hidden="true" />
            <ProjectArtwork project={hoveredProject} />
            <div>
              <strong>{t(`${hoveredProject.slug}_title`)}</strong>
              <i>{t("preview_label")}</i>
            </div>
          </div>
        ) : null}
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
