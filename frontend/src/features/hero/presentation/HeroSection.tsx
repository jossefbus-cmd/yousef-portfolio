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
    <section className="hero hero--cinematic" id="top" ref={sectionRef}>
      <nav className="site-nav" aria-label={t("nav_home")}>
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

      <div className="hero-film">
        <div className="hero-film__tunnel" aria-hidden="true">
          <i /><i /><i /><i /><i /><i />
        </div>

        <div className="hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">{t("eyebrow")}</p>
            <h1>
              {t("headline_lead")}
              <span>{t("headline_accent")}</span>
            </h1>
            <p className="hero__description">{t("hero_description")}</p>
            <div className="hero__actions">
              <a className="button button--primary" href="#work">
                {t("primary_cta")} <span aria-hidden="true">↗</span>
              </a>
              <a className="button button--glass" href="#contact">
                {t("secondary_cta")}
              </a>
            </div>
          </div>

          <div className="hero-scene">
            <div className="hero-scene__halo" aria-hidden="true" />
            <div className="hero-scene__logo-shell">
              <CinematicLogo alt={t("brand_logo_alt")} />
            </div>
            <div className="code-glass glass-panel" aria-hidden="true">
              <div className="window-dots"><i /><i /><i /></div>
              <div className="code-lines"><i /><i /><i /><i /><i /></div>
              <span>{t("scene_code_label")}</span>
            </div>
            <div className="phone-glass glass-panel" aria-hidden="true">
              <i className="phone-glass__notch" />
              <div className="phone-glass__screen"><i /><i /><i /></div>
              <span>{t("scene_mobile_label")}</span>
            </div>
            <div className="scene-chip scene-chip--swift" aria-hidden="true">SWIFT</div>
            <div className="scene-chip scene-chip--flutter" aria-hidden="true">FLUTTER</div>
          </div>
        </div>

        <div className="hero-film__track">
          <p>{t("known_technologies_label")}</p>
          <div aria-label={t("known_technologies_label")}>
            {heroTechnologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
          <small>{t("known_technologies_description")}</small>
        </div>

        <div className="hero-film__statement">
          <p>{t("about_kicker")}</p>
          <strong>{t("about_title")}</strong>
        </div>

        <div className="hero__bottom">
          <div className="hero__stats">
            {heroStats.map((stat) => (
              <div key={stat.valueKey}>
                <strong>{t(stat.valueKey)}</strong>
                <span>{t(stat.labelKey)}</span>
              </div>
            ))}
          </div>
          <a className="scroll-cue" href="#about">
            <span>{t("scroll_hint")}</span>
            <i aria-hidden="true">↓</i>
          </a>
        </div>

        <div className="hero-film__flash" aria-hidden="true" />
      </div>
    </section>
  );
}
