"use client";

import { LanguageSwitcher } from "../../../core/localization/LanguageSwitcher";
import { useLocalization } from "../../../core/localization/LocalizationProvider";
import { BrandLogo } from "../../../core/ui/BrandLogo";
import { CinematicLogo, useCinematicHero } from "../../cinematic-scroll/integration";
import { ThemeSwitcher } from "../../theme/integration";
import { heroStats } from "../data/heroStats";
import { heroTechnologies } from "../data/heroTechnologies";

export function HeroSection() {
  const { t } = useLocalization("home");
  const sectionRef = useCinematicHero<HTMLElement>();

  return (
    <section className="hero hero--cinematic-film" id="top" ref={sectionRef}>
      <nav className="site-nav film-nav" aria-label={t("nav_home")}>
        <BrandLogo alt={t("brand_logo_alt")} compact />
        <div className="site-nav__links">
          <a href="#top"><i>01</i>{t("nav_home")}</a>
          <a href="#about"><i>02</i>{t("nav_about")}</a>
          <a href="#work"><i>03</i>{t("nav_work")}</a>
          <a href="#stack"><i>04</i>{t("nav_stack")}</a>
          <a href="#contact"><i>05</i>{t("nav_contact")}</a>
        </div>
        <div className="site-nav__actions">
          <span className="availability-pill">
            <i aria-hidden="true" />
            {t("availability")}
          </span>
          <ThemeSwitcher />
          <LanguageSwitcher label={t("language_switch_label")} />
        </div>
      </nav>

      <div className="film-stage">
        <div className="film-stage__grain" aria-hidden="true" />
        <div className="film-stage__beam film-stage__beam--one" aria-hidden="true" />
        <div className="film-stage__beam film-stage__beam--two" aria-hidden="true" />

        <div className="film-logo-object">
          <div className="film-camera">
            <CinematicLogo alt={t("brand_logo_alt")} />
          </div>
        </div>

        <article className="film-title">
          <p className="eyebrow">{t("eyebrow")}</p>
          <h1>
            {t("headline_lead")}
            <span>{t("headline_accent")}</span>
          </h1>
          <p>{t("hero_description")}</p>
          <div className="film-title__actions">
            <a className="button button--primary" href="#work">
              {t("primary_cta")} <span aria-hidden="true">↗</span>
            </a>
            <a className="button button--glass" href="#contact">
              {t("secondary_cta")}
            </a>
          </div>
          <div className="film-title__credits" aria-label={t("about_kicker")}>
            {heroStats.map((stat) => (
              <span key={stat.valueKey}>
                <strong>{t(stat.valueKey)}</strong>
                <small>{t(stat.labelKey)}</small>
              </span>
            ))}
          </div>
        </article>

        <section className="film-stack" aria-label={t("known_technologies_label")}>
          <header>
            <p>{t("known_technologies_label")}</p>
            <span>{t("known_technologies_description")}</span>
          </header>
          <div className="film-stack__viewport">
            <div className="film-stack__world">
              {heroTechnologies.map((technology, index) => (
                <strong className={`film-stack__word film-stack__word--${index + 1}`} key={technology}>
                  {technology}
                </strong>
              ))}
              <i className="film-stack__line film-stack__line--one" aria-hidden="true" />
              <i className="film-stack__line film-stack__line--two" aria-hidden="true" />
              <i className="film-stack__line film-stack__line--three" aria-hidden="true" />
            </div>
          </div>
        </section>

        <div className="film-statement">
          <p>{t("about_kicker")}</p>
          <strong>{t("about_title")}</strong>
        </div>

        <div className="film-portal" aria-hidden="true">
          <i /><i /><i /><i /><i /><i /><i />
        </div>

        <div className="film-progress" aria-hidden="true">
          <span />
          <i>SCROLL / DIRECTED BY YOUSEF</i>
        </div>
        <div className="film-flash" aria-hidden="true" />
      </div>
    </section>
  );
}
