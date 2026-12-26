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
  const closeButton = useRef<HTMLButtonElement>(null);
  const previewButton = useRef<HTMLButtonElement>(null);
  const [enteringSlug, setEnteringSlug] = useState<string | null>(null);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAdvancing, setIsAdvancing] = useState(false);
  const [pausedByUser, setPausedByUser] = useState(false);
  const [pinnedPreview, setPinnedPreview] = useState(false);
  const activeProject = projects[activeIndex] ?? projects[0];
  const hoveredProject = projects.find((project) => project.slug === hoveredSlug) ?? null;

  useEffect(() => {
    projects.forEach((project) => router.prefetch(`/projects/${project.slug}`));
    return () => {
      if (navigationTimer.current) window.clearTimeout(navigationTimer.current);
    };
  }, [projects, router]);

  useEffect(() => {
    if (hoveredSlug || pinnedPreview || pausedByUser || isAdvancing || enteringSlug ||
        projects.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setIsAdvancing(true), 2000);
    return () => window.clearTimeout(timer);
  }, [hoveredSlug, pinnedPreview, pausedByUser, isAdvancing, enteringSlug, projects.length]);

  useEffect(() => {
    if (!isAdvancing || projects.length < 2) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % projects.length);
      setIsAdvancing(false);
    }, 720);
    return () => window.clearTimeout(timer);
  }, [isAdvancing, projects.length]);

  useEffect(() => {
    if (!pinnedPreview) return;
    closeButton.current?.focus();
    function dismiss(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setPinnedPreview(false);
        setHoveredSlug(null);
        previewButton.current?.focus();
      }
    }
    window.addEventListener("keydown", dismiss);
    return () => window.removeEventListener("keydown", dismiss);
  }, [pinnedPreview]);

  function selectProject(index: number) {
    setPausedByUser(true);
    setIsAdvancing(false);
    setHoveredSlug(null);
    setActiveIndex(index);
  }

  function openPreview() {
    if (isAdvancing) return;
    setHoveredSlug(activeProject.slug);
    setPinnedPreview(true);
  }

  function closePreview() {
    setPinnedPreview(false);
    setHoveredSlug(null);
    previewButton.current?.focus();
  }

  function openProject(event: MouseEvent<HTMLAnchorElement>, slug: string) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    event.preventDefault();
    if (navigationTimer.current) return;
    setEnteringSlug(slug);
    navigationTimer.current = window.setTimeout(() => router.push(`/projects/${slug}`), 620);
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
          <span>{t("showcase_frame_label")}</span><i /><i /><i />
        </div>
        <div className={["holo-project-grid", hoveredSlug ? "is-paused" : "", isAdvancing ? "is-advancing" : ""].filter(Boolean).join(" ")} aria-label={t("showcase_title")}>
          {projects.map((project, index) => {
            const title = t(`${project.slug}_title`);
            const deckPosition = (index - activeIndex + projects.length) % projects.length;
            const positionClass = ["is-current", "is-next", "is-back", "is-tail"][deckPosition] ?? "is-hidden";
            const style = { "--project-accent": project.accent, "--project-accent-alt": project.accentAlt } as CSSProperties;
            return (
              <div aria-hidden="true" className={`holo-project-card ${positionClass}`} data-project={project.slug} key={project.slug} style={style}>
                <article className="holo-project-card__surface">
                  <span className="holo-project-card__scan" aria-hidden="true" />
                  <span className="holo-project-card__meta"><i>{t(`${project.slug}_category`)}</i><b>{project.year}</b></span>
                  <ProjectArtwork project={project} />
                  <span className="holo-project-card__copy">
                    <strong>{title}</strong>
                    <small>{t(`${project.slug}_stack`)}</small>
                    <span className="holo-project-card__status">{t(`${project.slug}_status`)}</span>
                    <p>{t(`${project.slug}_summary`)}</p>
                  </span>
                  <span className="holo-project-card__open">{t("open_project_label")}<ArrowIcon direction="up-right" /></span>
                </article>
              </div>
            );
          })}
          <Link
            aria-label={`${t(`${activeProject.slug}_title`)} — ${t("open_project_label")}`}
            className="holo-project-hit-area"
            href={`/projects/${activeProject.slug}`}
            tabIndex={isAdvancing ? -1 : 0}
            onBlur={() => { if (!pinnedPreview) setHoveredSlug(null); }}
            onClick={(event) => openProject(event, activeProject.slug)}
            onFocus={() => { if (!isAdvancing) setHoveredSlug(activeProject.slug); }}
            onMouseEnter={() => { if (!isAdvancing) setHoveredSlug(activeProject.slug); }}
            onMouseLeave={() => { if (!pinnedPreview) setHoveredSlug(null); }}
          />
        </div>
        <div className="projects-showcase__frame-line" role="group" aria-label={t("showcase_frame_label")}>
          {projects.map((project, index) => (
            <button type="button" className={index === activeIndex ? "is-current" : ""} key={project.slug}
              aria-pressed={index === activeIndex} aria-label={t(`${project.slug}_title`)} title={t(`${project.slug}_title`)}
              onClick={() => selectProject(index)}><i aria-hidden="true" /></button>
          ))}
        </div>
      </div>
      <div className="projects-showcase__controls">
        <button type="button" ref={previewButton} onClick={openPreview} disabled={isAdvancing}>{t("preview_action")}</button>
        <button type="button" aria-pressed={pausedByUser} onClick={() => { setPausedByUser(!pausedByUser); }}>
          {t(pausedByUser ? "resume_action" : "pause_action")}
        </button>
        <span className="projects-showcase__position">{activeIndex + 1} / {projects.length}</span>
      </div>
      <div aria-hidden={!hoveredProject} role={pinnedPreview ? "dialog" : undefined}
        aria-modal={pinnedPreview || undefined} aria-label={pinnedPreview ? t("preview_action") : undefined}
        className={`screen-hologram${hoveredProject ? " is-active" : ""}${pinnedPreview ? " is-pinned" : ""}`}
        onClick={pinnedPreview ? closePreview : undefined}>
        {hoveredProject ? (
          <div className="screen-hologram__panel" onClick={pinnedPreview ? (event) => event.stopPropagation() : undefined}
            style={{ "--project-accent": hoveredProject.accent, "--project-accent-alt": hoveredProject.accentAlt } as CSSProperties}>
            <span className="screen-hologram__scan" aria-hidden="true" />
            <ProjectArtwork project={hoveredProject} />
            <div><strong>{t(`${hoveredProject.slug}_title`)}</strong><i>{t("preview_label")}</i></div>
            {pinnedPreview ? <button type="button" className="screen-hologram__close" ref={closeButton} onClick={closePreview}>{t("close_preview")}</button> : null}
          </div>
        ) : null}
      </div>
      <a className="projects-showcase__about" href="#about"><span>{homeT("about_cta")}</span><ArrowIcon direction="down" /></a>
      <div aria-live="polite" className={`hologram-entry${enteringSlug ? " is-active" : ""}`}>
        <span aria-hidden="true" /><i aria-hidden="true" />
        <strong>{enteringSlug ? `${t("hologram_entering")} ${t(`${enteringSlug}_title`)}` : ""}</strong>
      </div>
    </section>
  );
}
