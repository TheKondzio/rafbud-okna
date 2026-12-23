"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { serviceOptions } from "@/data/services";
import { trackConversion, trackEvent } from "@/lib/tracking";
import { sprawdz, type Bledy, type Pola } from "@/lib/leadValidation";
import { cn } from "@/lib/cn";

const input =
  "w-full rounded border border-ink-600 bg-ink-950 px-3.5 py-3 text-base text-paper-100 placeholder:text-paper-500 focus:border-accent-light focus:outline-none aria-[invalid=true]:border-red-400";

const puste: Pola = { imie: "", telefon: "", miejscowosc: "", usluga: "", wiadomosc: "", zgoda: false };

export function LeadForm({ usluga = "", compact = false }: { usluga?: string; compact?: boolean }) {
  const [pola, setPola] = useState<Pola>({ ...puste, usluga });
  const [bledy, setBledy] = useState<Bledy>({});
  const [stan, setStan] = useState<"gotowy" | "wysylanie" | "wyslane">("gotowy");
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

  const ustaw = <K extends keyof Pola>(k: K, v: Pola[K]) => {
    setPola((p) => ({ ...p, [k]: v }));
    setBledy((b) => ({ ...b, [k]: undefined }));
  };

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
    try {
      const r = await fetch("/api/contact", { method: "POST", body: d });
      const odp = (await r.json().catch(() => ({}))) as { bledy?: Bledy; komunikat?: string };
      if (r.ok) {
        trackEvent("generate_lead", { service: pola.usluga }); // bez danych osobowych
        trackConversion("lead");
        setPola(puste);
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
            {stan === "wysylanie" ? "Wysyłamy…" : "WYŚLIJ ZAPYTANIE"}
          </button>
          <p role="alert" className="mt-3 text-red-400 empty:hidden">{komunikat}</p>
        </div>
      </form>
    </div>
  );
}
