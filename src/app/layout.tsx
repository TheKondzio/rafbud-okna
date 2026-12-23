import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site, siteUrl } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { businessSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { GoogleTag } from "@/components/cookies/GoogleTag";
import { CookieConsentBanner } from "@/components/cookies/CookieConsentBanner";

const home = pageMetadata({
  title: "Okna Kraków – sprzedaż, montaż i serwis okien | RAF-BUD",
  absoluteTitle: true,
  description: "Montaż, wymiana i serwis okien w Krakowie i okolicach. Okna PCV, moskitiery, parapety, regulacja i naprawa. Zapytaj RAF-BUD o bezpłatną wycenę.",
  path: "/",
});

export const metadata: Metadata = {
  ...home,
  metadataBase: new URL(siteUrl),
  title: { default: "Okna Kraków – sprzedaż, montaż i serwis okien | RAF-BUD", template: "%s | RAF-BUD" },
  formatDetection: { telephone: false },
  ...(site.searchConsole && { verification: { google: site.searchConsole } }),
};

export const viewport: Viewport = { themeColor: "#0a0b0d", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" data-scroll-behavior="smooth">
      <head>
        <link rel="preload" href="/fonts/sora-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      {/* Dolny odstęp na telefonie robi miejsce na przyklejony pasek ZADZWOŃ / WYCENA. */}
      <body className="pb-14 lg:pb-0">
        <JsonLd data={businessSchema()} />
        {children}
        <GoogleTag />
        <CookieConsentBanner />
      </body>
    </html>
  );
}
