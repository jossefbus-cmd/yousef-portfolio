"use client";

import { useLocalization } from "../../../core/localization/LocalizationProvider";
import { ArrowIcon } from "../../../core/ui/ArrowIcon";
import { BrandLogo } from "../../../core/ui/BrandLogo";
import { contactLinks } from "../data/contactLinks";

export function ContactSection() {
  const { t } = useLocalization("home");

  return (
    <footer className="contact-section" id="contact">
      <div className="contact-section__orb" aria-hidden="true" />
      <div className="contact-section__content" data-reveal>
        <p className="section-kicker">{t("contact_kicker")}</p>
        <h2>{t("contact_title")}</h2>
        <p>{t("contact_body")}</p>
        <a className="button button--primary" href="mailto:hello@yousef.dev">
          {t("contact_cta")}
          <ArrowIcon direction="up-right" />
        </a>
      </div>
      <div className="contact-section__links" data-reveal>
        {contactLinks.map((link) => (
          <a href={link.href} key={link.id} rel="noreferrer" target={link.id === "email" ? undefined : "_blank"}>
            <span>{t(link.labelKey)}</span>
            <ArrowIcon direction="up-right" />
          </a>
        ))}
      </div>
      <div className="contact-section__footer" data-reveal>
        <BrandLogo alt={t("brand_logo_alt")} compact />
        <span>{t("footer_note")}</span>
        <a className="contact-section__top-link" href="#top">
          {t("footer_top")}
          <ArrowIcon direction="up" />
        </a>
      </div>
    </footer>
  );
}
