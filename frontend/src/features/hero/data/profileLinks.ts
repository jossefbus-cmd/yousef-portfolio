import type { ProfileLink } from "../domain/ProfileLink";

export const profileLinks: ProfileLink[] = [
  {
    id: "email",
    href: "mailto:hello@yousef.dev",
    labelKey: "contact_email_label",
  },
  {
    id: "github",
    href: "https://github.com/jossefbus-cmd",
    labelKey: "contact_github_label",
  },
  {
    id: "linkedin",
    href: "https://www.linkedin.com/",
    labelKey: "contact_linkedin_label",
  },
];
