import nodemailer from "nodemailer";
import { site } from "@/data/site";
import { serviceOptions } from "@/data/services";
import { sprawdz, type Pola } from "@/lib/leadValidation";

export const runtime = "nodejs";

const json = (dane: object, status: number) => Response.json(dane, { status });
const zadzwon = site.phone ? ` Zadzwoń do nas: ${site.phone}.` : "";

// Prosty limit: 5 zapytań na 10 minut z jednego adresu IP (w pamięci pojedynczej instancji serwera).
const historia = new Map<string, number[]>();
function zaCzesto(ip: string) {
  const teraz = Date.now();
  if (historia.size > 5000) historia.clear();
  const ostatnie = (historia.get(ip) ?? []).filter((t) => teraz - t < 600_000);
  if (ostatnie.length >= 5) return true;
  historia.set(ip, [...ostatnie, teraz]);
  return false;
}

const jednaLinia = (t: string) => t.replace(/[\r\n]+/g, " ").trim();

/** Prostsza alternatywa dla SMTP. */
async function wyslijPrzezFormspree(adres: string, p: Pola) {
  try {
    const r = await fetch(adres, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        _subject: `${site.name}: ${p.usluga}, ${p.miejscowosc}`,
        "Imię i nazwisko": p.imie,
        Telefon: p.telefon,
        Miejscowość: p.miejscowosc,
        "Rodzaj usługi": p.usluga,
        Wiadomość: p.wiadomosc || "(brak)",
      }),
      signal: AbortSignal.timeout(15_000),
    });
    if (r.ok) return json({ ok: true }, 200);
    console.error("Formspree: odpowiedź", r.status);
  } catch (e) {
    console.error("Formspree:", e);
  }
  return json({ komunikat: `Nie udało się wysłać zapytania. Spróbuj ponownie za chwilę.${zadzwon}` }, 502);
}

export async function POST(req: Request) {
  const zrodlo = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (zrodlo && host && URL.parse(zrodlo)?.host !== host) return json({ komunikat: "Niedozwolone źródło zapytania." }, 403);
  if (Number(req.headers.get("content-length") ?? 0) > 50_000)
    return json({ komunikat: "Wiadomość jest za długa. Skróć ją i spróbuj ponownie." }, 413);

  let d: FormData;
  try {
    d = await req.formData();
  } catch {
    return json({ komunikat: "Nie udało się odczytać formularza. Odśwież stronę i spróbuj ponownie." }, 400);
  }
  const t = (k: string) => {
    const v = d.get(k);
    return typeof v === "string" ? v : "";
  };

  // Boty wypełniają ukryte pole lub wysyłają formularz w ułamku sekundy. Odpowiadamy „OK”, ale nic nie wysyłamy.
  if (t("strona_www") || Number(t("czas")) < 1500) return json({ ok: true }, 200);

  const pola: Pola = {
    imie: jednaLinia(t("imie")),
    telefon: jednaLinia(t("telefon")),
    miejscowosc: jednaLinia(t("miejscowosc")),
    usluga: serviceOptions.includes(t("usluga")) ? t("usluga") : "",
    wiadomosc: t("wiadomosc").trim(),
    zgoda: t("zgoda") === "true",
  };
  const bledy = sprawdz(pola);
  if (Object.keys(bledy).length) return json({ bledy, komunikat: "Popraw zaznaczone pola." }, 422);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "brak";
  if (zaCzesto(ip)) return json({ komunikat: `Wysłano już kilka zapytań. Spróbuj ponownie za 10 minut.${zadzwon}` }, 429);

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_TO } = process.env;
  const odbiorca = MAIL_TO || site.email;
  const nadawca = MAIL_FROM || SMTP_USER;
  const formspree = process.env.FORMSPREE_ENDPOINT;
  if (!SMTP_HOST && formspree) return wyslijPrzezFormspree(formspree, pola);
  if (!SMTP_HOST || !odbiorca || !nadawca) {
    console.error("Formularz: brak konfiguracji wysyłki. Uzupełnij .env.local według .env.example.");
    return json({ komunikat: `Formularz nie jest jeszcze połączony ze skrzynką e-mail, więc zapytanie nie zostało wysłane.${zadzwon}` }, 503);
  }

  const port = Number(SMTP_PORT) || 465;
  try {
    await nodemailer
      .createTransport({
        host: SMTP_HOST,
        port,
        secure: port === 465,
        auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
        connectionTimeout: 10_000,
        socketTimeout: 20_000,
      })
      .sendMail({
        from: { name: `${site.name} – strona www`, address: nadawca },
        to: odbiorca,
        subject: `Zapytanie: ${pola.usluga}, ${pola.miejscowosc}`,
        text: [
          `Imię i nazwisko: ${pola.imie}`,
          `Telefon: ${pola.telefon}`,
          `Miejscowość: ${pola.miejscowosc}`,
          `Rodzaj usługi: ${pola.usluga}`,
          "",
          "Wiadomość:",
          pola.wiadomosc || "(brak)",
          "",
          "---",
          `Zgoda na przetwarzanie danych: tak, ${new Date().toLocaleString("pl-PL", { timeZone: "Europe/Warsaw" })}`,
          `Wysłano ze strony: ${jednaLinia(t("adres")).slice(0, 200)}`,
        ].join("\n"),
      });
  } catch (e) {
    console.error("Formularz: błąd wysyłki", e);
    return json({ komunikat: `Nie udało się wysłać zapytania. Spróbuj ponownie za chwilę.${zadzwon}` }, 502);
  }
  return json({ ok: true }, 200);
}
