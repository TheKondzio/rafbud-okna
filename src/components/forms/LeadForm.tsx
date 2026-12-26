"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { serviceOptions } from "@/data/services";
import { trackConversion, trackEvent } from "@/lib/tracking";
import { LIMIT_BAJTOW, LIMIT_ZDJEC, sprawdz, type Bledy, type Pola } from "@/lib/leadValidation";
import { cn } from "@/lib/cn";

const input =
  "w-full rounded border border-ink-600 bg-ink-950 px-3.5 py-3 text-base text-paper-100 placeholder:text-paper-500 focus:border-accent-light focus:outline-none aria-[invalid=true]:border-red-400";

/** Zmniejsza zdjęcie z telefonu do maks. 1600 px, żeby formularz wysyłał się szybko także przez sieć komórkową. */
async function zmniejsz(plik: File): Promise<File> {
  try {
    const bmp = await createImageBitmap(plik, { imageOrientation: "from-image" });
    const s = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * s);
    c.height = Math.round(bmp.height * s);
    c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise<Blob | null>((r) => c.toBlob(r, "image/jpeg", 0.78));
    if (!blob || (blob.size >= plik.size && plik.type === "image/jpeg")) return plik;
    return new File([blob], plik.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return plik; // np. HEIC w przeglądarce, która go nie odczytuje – wysyłamy oryginał
  }
}

const puste: Pola = { imie: "", telefon: "", miejscowosc: "", usluga: "", wiadomosc: "", zgoda: false };

export function LeadForm({ usluga = "", compact = false }: { usluga?: string; compact?: boolean }) {
  const [pola, setPola] = useState<Pola>({ ...puste, usluga });
  const [bledy, setBledy] = useState<Bledy>({});
  const [zdjecia, setZdjecia] = useState<File[]>([]);
  const [stan, setStan] = useState<"gotowy" | "zdjecia" | "wysylanie" | "wyslane">("gotowy");
  const [komunikat, setKomunikat] = useState("");
  const start = useRef(0);
  const form = useRef<HTMLFormElement>(null);
  const potwierdzenie = useRef<HTMLDivElement>(null);

  useEffect(() => {
    start.current = Date.now();
    const wybierz = (e: Event) => setPola((p) => ({ ...p, usluga: (e as CustomEvent<string>).detail }));
    window.addEventListener("wybierz-usluge", wybierz);
    return () => window.removeEventListener("wybierz-usluge", wybierz);
  }, []);

  useEffect(() => {
    if (stan === "wyslane") potwierdzenie.current?.focus();
  }, [stan]);

  const zaczety = useRef(false);
  const ustaw = <K extends keyof Pola>(k: K, v: Pola[K]) => {
    if (!zaczety.current) {
      zaczety.current = true;
      trackEvent("form_start");
    }
    setPola((p) => ({ ...p, [k]: v }));
    setBledy((b) => ({ ...b, [k]: undefined }));
  };

  async function dodaj(lista: FileList | null) {
    if (!lista?.length) return;
    const nowe = [...lista].filter((f) => f.type.startsWith("image/") || /\.(heic|heif)$/i.test(f.name));
    setStan("zdjecia");
    const male: File[] = [];
    for (const f of nowe.slice(0, LIMIT_ZDJEC - zdjecia.length)) male.push(await zmniejsz(f));
    const razem = [...zdjecia, ...male];
    let blad: string | undefined;
    if (nowe.length < lista.length) blad = "Dodaj pliki graficzne, np. JPG lub PNG.";
    else if (zdjecia.length + nowe.length > LIMIT_ZDJEC) blad = `Możesz dodać maksymalnie ${LIMIT_ZDJEC} zdjęć.`;
    while (razem.reduce((s, f) => s + f.size, 0) > LIMIT_BAJTOW) {
      razem.pop();
      blad = "Część zdjęć była za duża i nie została dodana. Łącznie mogą mieć do 4 MB.";
    }
    setZdjecia(razem);
    setBledy((b) => ({ ...b, zdjecia: blad }));
    setStan("gotowy");
  }

  async function wyslij(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setKomunikat("");
    const b = sprawdz(pola);
    setBledy(b);
    const pierwszy = Object.keys(b)[0];
    if (pierwszy) {
      form.current?.querySelector<HTMLElement>(`[name="${pierwszy}"]`)?.focus();
      return;
    }
    setStan("wysylanie");
    const d = new FormData();
    Object.entries(pola).forEach(([k, v]) => d.append(k, String(v)));
    d.append("strona_www", (e.currentTarget.elements.namedItem("strona_www") as HTMLInputElement).value);
    d.append("czas", String(Date.now() - start.current));
    d.append("adres", location.pathname);
    zdjecia.forEach((z) => d.append("zdjecia", z));
    try {
      const r = await fetch("/api/contact", { method: "POST", body: d });
      const odp = (await r.json().catch(() => ({}))) as { bledy?: Bledy; komunikat?: string };
      if (r.ok) {
        trackEvent("generate_lead", { service: pola.usluga }); // bez danych osobowych
        trackConversion("lead");
        setPola(puste);
        setZdjecia([]);
        setStan("wyslane");
        return;
      }
      if (odp.bledy) setBledy(odp.bledy);
      setKomunikat(odp.komunikat ?? "Nie udało się wysłać zapytania. Spróbuj ponownie za chwilę.");
    } catch {
      setKomunikat("Brak połączenia z internetem. Sprawdź sieć i wyślij ponownie, wpisane dane zostały zachowane.");
    }
    setStan("gotowy");
  }

  if (stan === "wyslane")
    return (
      <div ref={potwierdzenie} tabIndex={-1} role="status" className="rounded border border-ink-800 bg-ink-900 shadow-card">
        <div className="p-6 sm:p-8">
          <p className="font-display text-2xl font-semibold text-paper-100">Zapytanie wysłane</p>
          <p className="mt-3 max-w-[45ch] text-paper-300">Dziękujemy. Odezwiemy się pod podanym numerem telefonu, żeby omówić szczegóły i&nbsp;wycenę.</p>
          <button type="button" onClick={() => setStan("gotowy")} className="mt-6 rounded border border-ink-600 px-5 py-3 text-sm font-semibold hover:border-paper-300">Wyślij kolejne zapytanie</button>
        </div>
      </div>
    );

  const blad = (k: keyof Bledy) => bledy[k] && <p id={`blad-${k}`} className="mt-1.5 text-sm text-red-400">{bledy[k]}</p>;
  const aria = (k: keyof Bledy) => ({ "aria-invalid": Boolean(bledy[k]), "aria-describedby": bledy[k] ? `blad-${k}` : undefined });
  const full = compact ? "" : "sm:col-span-2";
  const etykieta = "mb-1.5 block text-xs font-medium uppercase tracking-wide text-paper-400";

  return (
    <div>
      <form ref={form} onSubmit={wyslij} noValidate className={cn("relative grid gap-5", !compact && "sm:grid-cols-2")}>
        <div>
          <label htmlFor="pole-imie" className={etykieta}>Imię i&nbsp;nazwisko</label>
          <input id="pole-imie" name="imie" autoComplete="name" className={input} value={pola.imie} onChange={(e) => ustaw("imie", e.target.value)} {...aria("imie")} />
          {blad("imie")}
        </div>
        <div>
          <label htmlFor="pole-telefon" className={etykieta}>Numer telefonu</label>
          <input id="pole-telefon" name="telefon" type="tel" autoComplete="tel" className={input} value={pola.telefon} onChange={(e) => ustaw("telefon", e.target.value)} {...aria("telefon")} />
          {blad("telefon")}
        </div>
        <div>
          <label htmlFor="pole-miejscowosc" className={etykieta}>Miejscowość</label>
          <input id="pole-miejscowosc" name="miejscowosc" autoComplete="address-level2" className={input} value={pola.miejscowosc} onChange={(e) => ustaw("miejscowosc", e.target.value)} {...aria("miejscowosc")} />
          {blad("miejscowosc")}
        </div>
        <div>
          <label htmlFor="pole-usluga" className={etykieta}>Rodzaj usługi</label>
          <select id="pole-usluga" name="usluga" className={input} value={pola.usluga} onChange={(e) => ustaw("usluga", e.target.value)} {...aria("usluga")}>
            <option value="">Wybierz usługę</option>
            {serviceOptions.map((o) => <option key={o}>{o}</option>)}
          </select>
          {blad("usluga")}
        </div>
        <div className={full}>
          <label htmlFor="pole-wiadomosc" className={etykieta}>Wiadomość <span className="normal-case text-paper-500">(opcjonalnie)</span></label>
          <textarea id="pole-wiadomosc" name="wiadomosc" rows={4} className={input} placeholder="Np. 5 okien w bloku, 2. piętro, wymiary około 150 × 140 cm" value={pola.wiadomosc} onChange={(e) => ustaw("wiadomosc", e.target.value)} {...aria("wiadomosc")} />
          {blad("wiadomosc")}
        </div>

        <div className={full}>
          <span className={etykieta}>Zdjęcia okien <span className="normal-case text-paper-500">(opcjonalnie, do {LIMIT_ZDJEC})</span></span>
          {zdjecia.length < LIMIT_ZDJEC && (
            <label className="flex cursor-pointer items-center justify-center rounded border border-dashed border-ink-600 bg-ink-950 px-4 py-3.5 text-sm font-semibold text-paper-200 transition-colors hover:border-accent-light has-[:focus-visible]:border-accent-light has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent-light">
              {stan === "zdjecia" ? "Przygotowujemy zdjęcia…" : "Dodaj zdjęcia z telefonu lub komputera"}
              <input type="file" name="zdjecia" accept="image/*,.heic,.heif" multiple className="sr-only" disabled={stan !== "gotowy"} onChange={(e) => { const el = e.target; void dodaj(el.files).then(() => { el.value = ""; }); }} />
            </label>
          )}
          {zdjecia.length > 0 && (
            <ul className="mt-2 space-y-1.5">
              {zdjecia.map((z, i) => (
                <li key={`${z.name}-${i}`} className="flex items-center justify-between gap-3 rounded bg-ink-950 pl-3 text-sm text-paper-300">
                  <span className="truncate">{z.name}</span>
                  <button type="button" onClick={() => { setZdjecia((l) => l.filter((_, n) => n !== i)); setBledy((b) => ({ ...b, zdjecia: undefined })); }} aria-label={`Usuń zdjęcie ${z.name}`} className="shrink-0 px-3 py-2.5 font-semibold text-accent-light hover:text-paper-100">Usuń</button>
                </li>
              ))}
            </ul>
          )}
          {blad("zdjecia")}
        </div>

        {/* Pułapka na boty, niewidoczna dla ludzi */}
        <div className="absolute -left-[9999px]" aria-hidden>
          <label>Strona www<input name="strona_www" tabIndex={-1} autoComplete="off" /></label>
        </div>

        <div className={full}>
          <label className="flex gap-3 text-sm leading-relaxed text-paper-400">
            <input type="checkbox" name="zgoda" checked={pola.zgoda} onChange={(e) => ustaw("zgoda", e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-accent" {...aria("zgoda")} />
            <span>
              Zgadzam się na przetwarzanie moich danych z&nbsp;formularza przez {site.legalName || site.name} w&nbsp;celu odpowiedzi na zapytanie i&nbsp;przygotowania wyceny.
              Zgodę mogę wycofać w&nbsp;każdej chwili. Szczegóły: <Link href="/polityka-prywatnosci" className="text-accent-light underline underline-offset-2 hover:text-paper-100">polityka prywatności</Link>.
            </span>
          </label>
          {blad("zgoda")}
        </div>

        <div className={full}>
          <button type="submit" disabled={stan !== "gotowy"} className="w-full rounded bg-accent px-5 py-3.5 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-accent-dark disabled:opacity-60">
            {stan === "wysylanie" ? "Wysyłamy…" : "WYŚLIJ I ZAMÓW WYCENĘ"}
          </button>
          <p role="alert" className="mt-3 text-red-400 empty:hidden">{komunikat}</p>
        </div>
      </form>
    </div>
  );
}
