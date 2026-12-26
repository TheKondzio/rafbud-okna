import { site, siteUrl } from "@/data/site";

export const dynamic = "force-static";

/** Stały adres z kodu QR. Prowadzi do wystawienia opinii w Google, a do czasu wpisania linku w site.ts na stronę kontaktu. */
export function GET() {
  return new Response(null, {
    status: 302,
    headers: { Location: site.googleReviewUrl || `${siteUrl}/kontakt`, "X-Robots-Tag": "noindex", "Cache-Control": "public, max-age=300" },
  });
}
