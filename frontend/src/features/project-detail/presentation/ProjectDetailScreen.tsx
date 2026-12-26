"use client";

import Link from "next/link";
import { LanguageSwitcher } from "../../../core/localization/LanguageSwitcher";
import { useLocalization } from "../../../core/localization/LocalizationProvider";
import { BrandLogo } from "../../../core/ui/BrandLogo";
import { ArrowIcon } from "../../../core/ui/ArrowIcon";
import { ThemeSwitcher } from "../../theme/integration";
import { detailSections } from "../data/detailSections";
import { getProjectDetail } from "../integration/projectsBridge";
import { DetailArtwork } from "./DetailArtwork";

export function ProjectDetailScreen({ slug }: { slug: string }) {
  const { t } = useLocalization("project-detail");
  const { t: homeText } = useLocalization("home");
  const detail = getProjectDetail(slug);

  if (!detail) {
    return (
      <main className="missing-project">
        <BrandLogo alt={homeText("brand_logo_alt")} />
        <div>
          <h1>{t("missing_title")}</h1>
          <p>{t("missing_body")}</p>
          <Link className="button button--primary" href="/#work">{t("back_to_work")}</Link>
        </div>
      </main>
    );
  }

  const { project, nextProject } = detail;

  return (
    <main className="project-detail-page">
      <header className="detail-nav">
        <BrandLogo alt={homeText("brand_logo_alt")} compact />
        <Link href="/#work">
          <ArrowIcon direction="left" />
          <span>{t("back_to_work")}</span>
        </Link>
        <div className="detail-nav__actions">
          <ThemeSwitcher />
          <LanguageSwitcher label={homeText("language_switch_label")} />
        </div>
      </header>

      <section className="detail-hero">
        <div className="detail-hero__copy">
          <p className="eyebrow">{t("project_label")} · {project.year}</p>
          <h1>{t(`${project.slug}_title`)}</h1>
          <strong>{t(`${project.slug}_category`)}</strong>
          <span className="detail-project-status">{t(`${project.slug}_status`)}</span>
          <p>{t(`${project.slug}_summary`)}</p>
          <div>
            <span>{t("stack_label")}</span>
            <i>{t(`${project.slug}_stack`)}</i>
          </div>
          {project.url ? <a className="button button--primary detail-project-link" href={project.url} target="_blank" rel="noreferrer">{t(`${project.slug}_link`)}</a> : null}
        </div>
        <DetailArtwork project={project} />
      </section>

      <section className="detail-story">
        <header>
          <p className="section-kicker">{t("overview_label")}</p>
          <h2>{t(`${project.slug}_summary`)}</h2>
        </header>
        <div className="detail-story__grid">
          {detailSections.map((section) => (
            <article key={section.contentSuffix}>
              <span>{section.number}</span>
              <h3>{t(section.labelKey)}</h3>
              <p>{t(`${project.slug}_${section.contentSuffix}`)}</p>
            </article>
          ))}
        </div>
        <div className="detail-features">
          <h3>{t("features_label")}</h3>
          <ul>{[1,2,3,4].map((number)=><li key={number}>{t(`${project.slug}_feature_${number}`)}</li>)}</ul>
        </div>
      </section>

      <Link className="next-project" href={`/projects/${nextProject.slug}`}>
        <span>{t("next_project_label")}</span>
        <strong>{t(`${nextProject.slug}_title`)}</strong>
        <i>
          {t("next_project_cta")}
          <ArrowIcon direction="up-right" />
        </i>
      </Link>
    </main>
  );
}
