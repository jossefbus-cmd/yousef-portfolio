"use client";

import Link from "next/link";
import { LanguageSwitcher } from "../../../core/localization/LanguageSwitcher";
import { useLocalization } from "../../../core/localization/LocalizationProvider";
import { BrandLogo } from "../../../core/ui/BrandLogo";
import { ThemeSwitcher } from "../../theme/integration";
import { detailSections } from "../data/detailSections";
import { getProjectDetail } from "../integration/projectsBridge";
import { DetailArtwork } from "./DetailArtwork";

export function ProjectDetailScreen({ slug }: { slug: string }) {
  const { t } = useLocalization("project-detail");
  const { t: homeText } = useLocalization("home");
  const detail = getProjectDetail(slug);

  return (
    <main className="portfolio-page detail-page">
      <header className="portfolio-header">
        <BrandLogo alt={homeText("brand_logo_alt")} compact />
        <Link className="detail-back" href="/#work">{t("back_to_work")}</Link>
        <div className="portfolio-header__controls"><ThemeSwitcher /><LanguageSwitcher label={homeText("language_switch_label")} /></div>
      </header>
      {!detail ? (
        <section className="section-shell missing-project">
          <h1>{t("missing_title")}</h1><p>{t("missing_body")}</p>
          <Link className="button button--primary" href="/#work">{t("back_to_work")}</Link>
        </section>
      ) : (
        <>
          <section className="section-shell detail-hero">
            <div className="detail-hero__copy">
              <p className="section-kicker">{t("project_label")} · {detail.project.year}</p>
              <div className="status-label">{t(`${slug}_status`)}</div>
              <h1>{t(`${slug}_title`)}</h1>
              <strong>{t(`${slug}_category`)}</strong>
              <p>{t(`${slug}_summary`)}</p>
              <div className="detail-stack"><span>{t("stack_label")}</span><p>{t(`${slug}_stack`)}</p></div>
              {detail.project.url ? <a className="button button--primary" href={detail.project.url} target="_blank" rel="noreferrer">{t(`${slug}_link`)}</a> : null}
            </div>
            <DetailArtwork project={detail.project} />
          </section>
          <section className="section-shell detail-story">
            <header className="section-heading"><p className="section-kicker">{t("overview_label")}</p><h2>{t(`${slug}_title`)}</h2></header>
            <div className="detail-story__grid">
              {detailSections.map((section) => <article key={section.contentSuffix}><h3>{t(section.labelKey)}</h3><p>{t(`${slug}_${section.contentSuffix}`)}</p></article>)}
            </div>
            <div className="detail-features">
              <h3>{t("features_label")}</h3>
              <ul>{[1,2,3,4].map((number) => <li key={number}>{t(`${slug}_feature_${number}`)}</li>)}</ul>
            </div>
          </section>
          <section className="section-shell next-project-wrap">
            <Link className="next-project" href={`/projects/${detail.nextProject.slug}`}>
              <span>{t("next_project_label")}</span><strong>{t(`${detail.nextProject.slug}_title`)}</strong><span className="project-card__cta">{t("next_project_cta")}</span>
            </Link>
          </section>
        </>
      )}
    </main>
  );
}
