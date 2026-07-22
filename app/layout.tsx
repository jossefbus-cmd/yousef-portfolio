import type { Metadata } from "next";
import { headers } from "next/headers";
import { LocalizationProvider } from "../frontend/src/core/localization/LocalizationProvider";
import arHome from "../languages/ar/home.json";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const socialImage = `${protocol}://${host}/og.png`;

  return {
    title: arHome.meta_title,
    description: arHome.meta_description,
    icons: {
      icon: "/yousef-portfolio.svg",
      shortcut: "/yousef-portfolio.svg",
    },
    openGraph: {
      type: "website",
      title: arHome.meta_title,
      description: arHome.meta_description,
      images: [{ url: socialImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: arHome.meta_title,
      description: arHome.meta_description,
      images: [socialImage],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <LocalizationProvider>{children}</LocalizationProvider>
      </body>
    </html>
  );
}
