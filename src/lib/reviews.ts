import "server-only";

export type Opinie = {
  srednia: number;
  liczba: number;
  link: string;
  lista: { autor: string; link: string; ocena: number; tekst: string; kiedy: string }[];
};

type OdpowiedzGoogle = {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: {
    rating?: number;
    relativePublishTimeDescription?: string;
    text?: { text?: string };
    originalText?: { text?: string };
    authorAttribution?: { displayName?: string; uri?: string };
  }[];
};

/** Pobiera prawdziwe opinie z Places API (New). Bez klucza zwraca null i nic nie udaje. */
export async function pobierzOpinie(): Promise<Opinie | null> {
  const klucz = process.env.GOOGLE_PLACES_API_KEY;
  const id = process.env.GOOGLE_PLACE_ID;
  if (!klucz || !id) return null;
  try {
    const r = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(id)}?languageCode=pl`, {
      headers: { "X-Goog-Api-Key": klucz, "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri,reviews" },
      next: { revalidate: 86400 },
    });
    if (!r.ok) {
      console.error("Opinie Google: odpowiedź", r.status);
      return null;
    }
    const d = (await r.json()) as OdpowiedzGoogle;
    if (!d.rating || !d.reviews?.length) return null;
    return {
      srednia: d.rating,
      liczba: d.userRatingCount ?? d.reviews.length,
      link: d.googleMapsUri ?? "",
      lista: d.reviews
        .map((o) => ({
          autor: o.authorAttribution?.displayName ?? "Użytkownik Google",
          link: o.authorAttribution?.uri ?? "",
          ocena: o.rating ?? 0,
          tekst: o.originalText?.text ?? o.text?.text ?? "",
          kiedy: o.relativePublishTimeDescription ?? "",
        }))
        .filter((o) => o.tekst),
    };
  } catch (e) {
    console.error("Opinie Google:", e);
    return null;
  }
}
