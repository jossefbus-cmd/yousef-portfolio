"use client";

import { useRef, type PointerEvent } from "react";
import { LanguageSwitcher } from "../../../core/localization/LanguageSwitcher";
import { useLocalization } from "../../../core/localization/LocalizationProvider";
import { BrandLogo } from "../../../core/ui/BrandLogo";
import { ArrowIcon } from "../../../core/ui/ArrowIcon";
import { ImmersiveScene } from "../../immersive-scene/integration";
import { ThemeSwitcher } from "../../theme/integration";
import { heroStats } from "../data/heroStats";
import { heroTechnologies } from "../data/heroTechnologies";

export function HeroSection() {
  const { t } = useLocalization("home");
  const sceneRef = useRef<HTMLDivElement>(null);

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (!sceneRef.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    sceneRef.current.style.setProperty("--pointer-x", x.toFixed(3));
    sceneRef.current.style.setProperty("--pointer-y", y.toFixed(3));
  }

  return (
    <section className="hero" id="top" onPointerMove={handlePointerMove}>
      <div className="hero-orb hero-orb--silver" aria-hidden="true" />
      <div className="hero-orb hero-orb--navy" aria-hidden="true" />
      <ImmersiveScene />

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
              {t("primary_cta")}
              <ArrowIcon direction="up-right" />
            </a>
            <a className="button button--glass" href="#contact">
              {t("secondary_cta")}
            </a>
          </div>
          <div className="hero__skills">
            <p className="hero__skills-title">{t("known_technologies_label")}</p>
            <p className="hero__skills-description">{t("known_technologies_description")}</p>
            <div className="hero__stack" aria-label={t("known_technologies_label")}>
              {heroTechnologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="hero-scene" ref={sceneRef} aria-hidden="true">
          <div className="hero-scene__halo" />
          <div className="hero-scene__logo-shell">
            <img src="/yousef-portfolio.svg" alt="" width="969" height="662" />
          </div>
          <div className="code-glass glass-panel">
            <div className="window-dots"><i /><i /><i /></div>
            <div className="code-lines"><i /><i /><i /><i /><i /></div>
            <span>{t("scene_code_label")}</span>
          </div>
          <div className="phone-glass glass-panel">
            <i className="phone-glass__notch" />
            <div className="phone-glass__screen"><i /><i /><i /></div>
            <span>{t("scene_mobile_label")}</span>
          </div>
          <div className="scene-chip scene-chip--swift">SWIFT</div>
          <div className="scene-chip scene-chip--flutter">FLUTTER</div>
        </div>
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
          <span className="scroll-cue__icon" aria-hidden="true">
            <ArrowIcon direction="down" />
          </span>
        </a>
      </div>
    </section>
  );
}
