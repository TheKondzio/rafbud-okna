// ============================================================================
// DANE FIRMY — JEDYNE MIEJSCE DO UZUPEŁNIENIA
// Puste pole ("") = jeszcze nie podano. Strona sama ukrywa puste dane, więc nic
// zmyślonego nie trafi do klientów ani do Google. Hasła wpisuje się osobno, w
// pliku .env.local (wzór: .env.example).
// ============================================================================

export const site = {
  name: "RAF-BUD",
  // Docelowa domena, bez ukośnika na końcu. Trafia do sitemap, adresów kanonicznych i danych dla Google.
  domain: "https://rafbud.com.pl",
  // Pełna nazwa z CEIDG/KRS — trafia do polityki prywatności.
  legalName: "",
  // Numer w dowolnym zapisie, np. "+48 123 456 789". Uruchamia przyciski „Zadzwoń”.
  phone: "+48 508 913 198",
  email: "rafal.kadziola@rafbud.com.pl",
  // true = pokaż też kontakt przez WhatsApp (na numer wpisany wyżej)
  whatsapp: false,
  // np. "Poniedziałek–piątek, 8:00–17:00" oraz to samo dla Google, np. "Mo-Fr 08:00-17:00"
  hours: "",
  hoursSchema: "",
  // Baza firmy, w miejscowniku — używana w zdaniach na stronie.
  baseIn: "w Kalwarii Zebrzydowskiej",
  // Adres siedziby — taki sam jak w Profilu Firmy w Google.
  address: { street: "", postalCode: "", city: "Kalwaria Zebrzydowska" },
  nip: "",
  regon: "",
  social: { facebook: "", instagram: "", google: "" },

  // Logo: puste = napis „RAF-BUD”. Własne: wrzuć plik do public/img i wpisz np. "/img/logo.png".
  logo: "",
  heroBackgroundImage: "/img/hero.jpg",
  // Mapa Google (ładuje się po kliknięciu). Możesz wkleić adres własnej mapy z „Moje mapy” → Umieść na stronie.
  googleMapEmbed: "https://www.google.com/maps?q=Krak%C3%B3w&hl=pl&z=10&output=embed",

  // Kod z Google Search Console (metoda „Tag HTML”, sama wartość content).
  searchConsole: "",

  // Google Analytics 4 i Google Ads. Po wpisaniu ID pojawia się baner zgody,
  // a tag ładuje się dopiero po zgodzie. Puste = nic się nie ładuje.
  googleTag: {
    ga4Id: "", // "G-XXXXXXXXXX"
    adsId: "", // "AW-XXXXXXXXX"
    // Etykiety konwersji Google Ads: "AW-XXXXXXXXX/AbCdEf". Puste = nie wysyłamy.
    conversions: { lead: "", phone: "", whatsapp: "" },
  },
};

/** Adres strony: pole `domain`, chyba że ustawisz NEXT_PUBLIC_SITE_URL. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || site.domain).replace(/\/$/, "");

const digits = site.phone.replace(/[^\d+]/g, "").replace(/^00/, "+");
/** Numer międzynarodowy, np. +48123456789 (pusty, gdy brak telefonu). */
export const phoneE164 = !digits ? "" : digits.startsWith("+") ? digits : digits.length === 9 ? `+48${digits}` : `+${digits}`;
export const whatsappHref =
  site.whatsapp && phoneE164
    ? `https://wa.me/${phoneE164.slice(1)}?text=${encodeURIComponent("Dzień dobry, chcę zapytać o okna.")}`
    : "";
export const addressLine = [site.address.street, `${site.address.postalCode} ${site.address.city}`.trim()].filter(Boolean).join(", ");
