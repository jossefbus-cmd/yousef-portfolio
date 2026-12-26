import type { Metadata } from "next";
import { headers } from "next/headers";
import { loadLanguageCatalog } from "../frontend/src/core/localization/languageCatalog.server";
import { LocalizationProvider } from "../frontend/src/core/localization/LocalizationProvider";
import { ThemeProvider } from "../frontend/src/features/theme/integration";
import enHome from "../languages/en/home.json";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const socialImage = `${protocol}://${host}/og-portfolio.png`;

  return {
    title: enHome.meta_title,
    description: enHome.meta_description,
    icons: {
      icon: "/yousef-portfolio.svg",
      shortcut: "/yousef-portfolio.svg",
    },
    openGraph: {
      type: "website",
      title: enHome.meta_title,
      description: enHome.meta_description,
      images: [{ url: socialImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: enHome.meta_title,
      description: enHome.meta_description,
      images: [socialImage],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const languageCatalog = await loadLanguageCatalog();

  return (
    <html data-theme="dark" lang="en" dir="ltr" suppressHydrationWarning>
      <body>
        <LocalizationProvider catalog={languageCatalog}>
          <ThemeProvider>{children}</ThemeProvider>
        </LocalizationProvider>
      </body>
    </html>
  );
}
