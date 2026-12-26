"use client";

import { LanguageSwitcher } from "../../../core/localization/LanguageSwitcher";
import { useLocalization } from "../../../core/localization/LocalizationProvider";
import { BrandLogo } from "../../../core/ui/BrandLogo";
import { ThemeSwitcher } from "../../theme/integration";
import { heroStats } from "../data/heroStats";
import { profileLinks } from "../data/profileLinks";

export function HeroSection() {
  const { t } = useLocalization("home");
  return (
    <>
      <header className="portfolio-header">
        <BrandLogo alt={t("brand_logo_alt")} compact />
        <nav aria-label={t("nav_home")} className="portfolio-nav">
          <a href="#work">{t("nav_work")}</a><a href="#about">{t("nav_about")}</a><a href="#stack">{t("nav_stack")}</a><a href="#contact">{t("nav_contact")}</a>
        </nav>
        <div className="portfolio-header__controls"><ThemeSwitcher /><LanguageSwitcher label={t("language_switch_label")} /></div>
      </header>
      <section className="hero section-shell">
        <div className="hero__copy">
          <p className="section-kicker">{t("eyebrow")}</p>
          <p className="hero__name">{t("profile_name")} <span>· {t("profile_role")}</span></p>
          <h1>{t("headline_lead")} <span>{t("headline_accent")}</span></h1>
          <p className="hero__description">{t("hero_description")}</p>
          <div className="hero__actions">
            <a className="button button--primary" href="#work">{t("primary_cta")}</a>
            <a className="button button--secondary" href={profileLinks[0].href} target="_blank" rel="noreferrer">{t("secondary_cta")}</a>
          </div>
        </div>
        <aside className="hero__focus" aria-label={t("built_for_label")}>
          <div className="hero__focus-heading">{t("built_for_label")}</div>
          {heroStats.map((stat) => <div key={stat.valueKey} className="focus-row"><strong>{t(stat.valueKey)}</strong><span>{t(stat.labelKey)}</span></div>)}
        </aside>
      </section>
    </>
  );
}
