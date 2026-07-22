import type { ContactLink } from "../domain/ContactLink";

export const contactLinks: ContactLink[] = [
  { id: "email", href: "mailto:hello@yousef.dev", labelKey: "contact_email_label" },
  { id: "github", href: "https://github.com/", labelKey: "contact_github_label" },
  { id: "linkedin", href: "https://www.linkedin.com/", labelKey: "contact_linkedin_label" },
];
