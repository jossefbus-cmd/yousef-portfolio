"use client";

import { useLocalization } from "../../../core/localization/LocalizationProvider";
import { storyChapters } from "../data/storyChapters";
import { technologyGroups } from "../data/technologyGroups";

export function AboutSection() {
  const { t } = useLocalization("home");
  return (
    <>
      <section className="section-shell about-section" id="about">
        <div className="about-intro"><p className="section-kicker">{t("about_kicker")}</p><h2>{t("about_title")}</h2><p>{t("about_body")}</p></div>
        <div className="approach"><div className="section-heading"><p className="section-kicker">{t("story_kicker")}</p><h2>{t("story_title")}</h2><p>{t("story_intro")}</p></div>
          {storyChapters.map((chapter) => <article key={chapter.index}><h3>{t(chapter.titleKey)}</h3><p>{t(chapter.bodyKey)}</p></article>)}
        </div>
      </section>
      <section className="section-shell skills-section" id="stack">
        <header className="section-heading"><p className="section-kicker">{t("tech_kicker")}</p><h2>{t("tech_title")}</h2><p>{t("tech_description")}</p></header>
        <div className="skills-grid">{technologyGroups.map((group) => <article key={group.titleKey}>
          <h3>{t(group.titleKey)}</h3><p>{t(group.descriptionKey)}</p><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
        </article>)}</div>
      </section>
    </>
  );
}
