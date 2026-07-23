"use client";

import { LanguageSwitcher } from "../../../core/localization/LanguageSwitcher";
import { useLocalization } from "../../../core/localization/LocalizationProvider";
import { BrandLogo } from "../../../core/ui/BrandLogo";
import { ThemeSwitcher } from "../../theme/integration";
import { profileLinks } from "../data/profileLinks";

export function HeroSection() {
  const { t } = useLocalization("home");

  return (
    <>
      <header className="portfolio-header">
        <BrandLogo alt={t("brand_logo_alt")} compact />
        <div className="portfolio-header__controls">
          <ThemeSwitcher />
          <LanguageSwitcher label={t("language_switch_label")} />
        </div>
      </header>

      <aside className="profile-panel" aria-labelledby="profile-name">
        <div
          aria-label={t("profile_photo_placeholder_label")}
          className="profile-photo"
          role="img"
        >
          <span aria-hidden="true" />
          <i aria-hidden="true" />
        </div>

        <div className="profile-panel__identity">
          <p className="profile-panel__status">
            <i aria-hidden="true" />
            {t("profile_status")}
          </p>
          <h1 id="profile-name">{t("profile_name")}</h1>
          <strong>{t("profile_role")}</strong>
          <p>{t("profile_summary")}</p>
        </div>

        <div className="profile-socials" aria-label={t("profile_socials_label")}>
          {profileLinks.map((link) => (
            <a
              aria-label={t(link.labelKey)}
              className={`profile-social profile-social--${link.id}`}
              href={link.href}
              key={link.id}
              rel={link.href.startsWith("http") ? "noreferrer" : undefined}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              title={t(link.labelKey)}
            >
              <span aria-hidden="true" />
            </a>
          ))}
        </div>
      </aside>
    </>
  );
}
