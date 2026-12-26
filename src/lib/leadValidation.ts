/** Wspólne zasady dla formularza w przeglądarce i dla serwera. */
export const LIMIT_ZDJEC = 5;
/** Suma załączników. Vercel przyjmuje do 4,5 MB na zapytanie. */
export const LIMIT_BAJTOW = 4_000_000;

export type Pola = { imie: string; telefon: string; miejscowosc: string; usluga: string; wiadomosc: string; zgoda: boolean };
export type Bledy = Partial<Record<keyof Pola | "zdjecia", string>>;

export function sprawdz(p: Pola): Bledy {
  const b: Bledy = {};
  if (p.imie.trim().length < 2) b.imie = "Wpisz imię i nazwisko.";
  else if (p.imie.length > 100) b.imie = "Skróć ten wpis do 100 znaków.";
  const cyfry = p.telefon.replace(/\D/g, "");
  if (cyfry.length < 9 || cyfry.length > 15 || /[^\d\s+()./-]/.test(p.telefon)) b.telefon = "Podaj numer telefonu, np. 9 cyfr.";
  if (p.miejscowosc.trim().length < 2) b.miejscowosc = "Wpisz miejscowość.";
  else if (p.miejscowosc.length > 100) b.miejscowosc = "Skróć ten wpis do 100 znaków.";
  if (!p.usluga) b.usluga = "Wybierz rodzaj usługi.";
  if (p.wiadomosc.length > 3000) b.wiadomosc = "Skróć wiadomość do 3000 znaków.";
  if (!p.zgoda) b.zgoda = "Zaznacz zgodę, żebyśmy mogli odpowiedzieć.";
  return b;
}
