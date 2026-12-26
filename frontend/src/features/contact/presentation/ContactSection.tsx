"use client";
import { useLocalization } from "../../../core/localization/LocalizationProvider";
import { BrandLogo } from "../../../core/ui/BrandLogo";
import { contactLinks } from "../data/contactLinks";

export function ContactSection() {
  const { t } = useLocalization("home");
  return (
    <footer className="section-shell contact-section" id="contact">
      <div className="contact-section__content">
        <div><p className="section-kicker">{t("contact_kicker")}</p><h2>{t("contact_title")}</h2><p>{t("contact_body")}</p></div>
        <a className="button button--primary" href={contactLinks[0].href} target="_blank" rel="noreferrer">{t("contact_cta")}</a>
      </div>
      <div className="contact-section__footer">
        <BrandLogo alt={t("brand_logo_alt")} compact />
        <span>{t("footer_note")}</span><a href="#top">{t("footer_top")}</a>
      </div>
    </footer>
  );
}
