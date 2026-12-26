import nodemailer from "nodemailer";
import { site } from "@/data/site";
import { serviceOptions } from "@/data/services";
import { LIMIT_BAJTOW, LIMIT_ZDJEC, sprawdz, type Pola } from "@/lib/leadValidation";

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

/** Rozpoznaje obraz po zawartości, a nie po nazwie pliku. */
function rozszerzenie(b: Buffer): string | null {
  if (b.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return "jpg";
  if (b.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47]))) return "png";
  if (b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP") return "webp";
  if (b.toString("latin1", 4, 8) === "ftyp") {
    const marka = b.toString("latin1", 8, 12);
    if (/^(heic|heix|mif1|msf1|heim|heis)$/.test(marka)) return "heic";
    if (marka === "avif") return "avif";
  }
  return null;
}

const jednaLinia = (t: string) => t.replace(/[\r\n]+/g, " ").trim();

/** Prostsza alternatywa dla SMTP. */
async function wyslijPrzezFormspree(adres: string, p: Pola, liczbaZdjec: number) {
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
        // Formspree w darmowym planie nie przyjmuje plików, dlatego przekazujemy samą informację.
        ...(liczbaZdjec && { Zdjęcia: `Klient dołączył ${liczbaZdjec}, ale nie da się ich przesłać tą drogą. Poproś o nie w rozmowie.` }),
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
  if (Number(req.headers.get("content-length") ?? 0) > LIMIT_BAJTOW + 400_000)
    return json({ komunikat: "Zdjęcia są za duże. Łącznie mogą mieć do 4 MB." }, 413);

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

  const pliki = d.getAll("zdjecia").filter((p): p is File => typeof p !== "string" && p.size > 0);
  if (pliki.length > LIMIT_ZDJEC || pliki.reduce((s, p) => s + p.size, 0) > LIMIT_BAJTOW)
    return json({ bledy: { zdjecia: `Dodaj do ${LIMIT_ZDJEC} zdjęć, łącznie do 4 MB.` }, komunikat: "Popraw zaznaczone pola." }, 422);
  const zalaczniki: { filename: string; content: Buffer }[] = [];
  for (const [i, p] of pliki.entries()) {
    const content = Buffer.from(await p.arrayBuffer());
    const roz = rozszerzenie(content);
    if (!roz) return json({ bledy: { zdjecia: "Dodaj zdjęcia w formacie JPG, PNG, WEBP lub HEIC." }, komunikat: "Popraw zaznaczone pola." }, 422);
    zalaczniki.push({ filename: `zdjecie-${i + 1}.${roz}`, content });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "brak";
  if (zaCzesto(ip)) return json({ komunikat: `Wysłano już kilka zapytań. Spróbuj ponownie za 10 minut.${zadzwon}` }, 429);

  const { SMTP_PASS, MAIL_FROM, MAIL_TO } = process.env;
  // Wystarczy SMTP_PASS. Pozostałe zmienne są potrzebne tylko przy innej skrzynce lub serwerze.
  const SMTP_HOST = process.env.SMTP_HOST || (SMTP_PASS ? site.mail.host : "");
  const SMTP_USER = process.env.SMTP_USER || (SMTP_PASS ? site.email : "");
  const odbiorca = MAIL_TO || site.email;
  const nadawca = MAIL_FROM || SMTP_USER;
  const formspree = process.env.FORMSPREE_ENDPOINT;
  if (!SMTP_HOST && formspree) return wyslijPrzezFormspree(formspree, pola, zalaczniki.length);
  if (!SMTP_HOST || !odbiorca || !nadawca) {
    console.error("Formularz: brak konfiguracji wysyłki. Dodaj SMTP_PASS (hasło do skrzynki) w Vercel → Environment Variables i opublikuj stronę ponownie.");
    return json({ komunikat: `Formularz nie jest jeszcze połączony ze skrzynką e-mail, więc zapytanie nie zostało wysłane.${zadzwon}` }, 503);
  }

  const port = Number(process.env.SMTP_PORT) || site.mail.port;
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
        attachments: zalaczniki,
        text: [
          `Imię i nazwisko: ${pola.imie}`,
          `Telefon: ${pola.telefon}`,
          `Miejscowość: ${pola.miejscowosc}`,
          `Rodzaj usługi: ${pola.usluga}`,
          "",
          "Wiadomość:",
          pola.wiadomosc || "(brak)",
          "",
          `Zdjęcia: ${zalaczniki.length || "brak"}`,
          "---",
          `Zgoda na przetwarzanie danych: tak, ${new Date().toLocaleString("pl-PL", { timeZone: "Europe/Warsaw" })}`,
          `Wysłano ze strony: ${jednaLinia(t("adres")).slice(0, 200)}`,
        ].join("\n"),
      });
  } catch (e) {
    const kod = (e as { code?: string }).code;
    const podpowiedz =
      kod === "EAUTH" ? "Serwer odrzucił login lub hasło. Popraw SMTP_PASS."
      : kod === "EDNS" || kod === "ENOTFOUND" || kod === "ECONNECTION" || kod === "ETIMEDOUT" || kod === "ESOCKET" ? "Brak połączenia z serwerem poczty. Sprawdź SMTP_HOST i SMTP_PORT."
      : "";
    console.error("Formularz: błąd wysyłki.", podpowiedz, e);
    return json({ komunikat: `Nie udało się wysłać zapytania. Spróbuj ponownie za chwilę.${zadzwon}` }, 502);
  }
  return json({ ok: true }, 200);
}
