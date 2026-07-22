"use client";

import { useLocalization } from "../../../core/localization/LocalizationProvider";
import { SectionHeading } from "../../../core/ui/SectionHeading";
import { useHorizontalJourney } from "../../cinematic-scroll/integration";
import { technologyGroups } from "../data/technologyGroups";

export function AboutSection() {
  const { t } = useLocalization("home");
  const sectionRef = useHorizontalJourney<HTMLElement>();

  return (
    <section className="about-section about-section--cinematic" id="about" ref={sectionRef}>
      <span className="about-stack-anchor" id="stack" />
      <div className="about-film">
        <div className="about-film__rail">
          <article className="about-film__panel about-film__panel--profile">
            <div className="about-section__copy" data-reveal>
              <SectionHeading
                kicker={t("about_kicker")}
                title={t("about_title")}
                description={t("about_body")}
              />
            </div>
          </article>

          <article className="about-film__panel about-film__panel--stack">
            <div className="technology-map">
              <div className="technology-map__intro" data-reveal>
                <p className="section-kicker">{t("tech_kicker")}</p>
                <h3>{t("tech_title")}</h3>
                <p>{t("tech_description")}</p>
              </div>
              <div className="technology-map__groups">
                {technologyGroups.map((group, index) => (
                  <div className="technology-group" data-reveal key={group.titleKey}>
                    <span className="technology-group__index">0{index + 1}</span>
                    <div className="technology-group__content">
                      <h4>{t(group.titleKey)}</h4>
                      <p>{t(group.descriptionKey)}</p>
                      <div className="technology-group__items">
                        {group.items.map((item) => <strong key={item}>{item}</strong>)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
