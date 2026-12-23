# RAF-BUD – Okna Kraków

Next.js 16, React 19, TypeScript, Tailwind CSS 3. Wymaga Node.js 20.9 lub nowszego.

## Uruchomienie na komputerze

```bash
npm install
npm run dev
```

Otwórz http://localhost:3000.

## Co uzupełnić przed publikacją

1. **Dane firmy: `src/data/site.ts`.** Telefon, e-mail i miejscowość są wpisane. Uzupełnij pełną nazwę, ulicę, kod i NIP. Domena, godziny, godziny, profile, GA4, Google Ads i Search Console są w jednym pliku.
2. **Formularz: `.env.local`** (wzór: `.env.example`; na serwerze: Environment Variables).
   - Domena strony jest w `src/data/site.ts` (pole `domain`). Sprawdź ją przed publikacją, bo trafia do Google.
   - Formularz: dane SMTP skrzynki albo własny adres Formspree. Bez tego klient widzi komunikat, że zapytanie nie zostało wysłane.
3. **Polityki prywatności i cookies** to wzory dopasowane do działania strony. Powinien je sprawdzić prawnik.

## Realizacje: dwa sposoby

**Panel /admin (najwygodniejszy na co dzień).** Logujesz się i dodajesz prace ze zdjęciami, także „przed” i „po”. Jednorazowa konfiguracja: `PANEL.md`.

**Foldery (bez konfiguracji).** Wrzuć zdjęcie do `public/realizacje/<kategoria>/`, opcjonalnie dodaj podpis w `src/data/opisy-zdjec.json` i opublikuj stronę ponownie. Pierwsze prawdziwe zdjęcie w kategorii zastępuje wizualizacje `demo-…`.

Gdy w panelu jest co najmniej jedna opublikowana praca, strona pokazuje prace z panelu zamiast folderów.

## Gdzie co zmienić

| Co | Plik |
| --- | --- |
| Usługi, ich podstrony i pytania | `src/data/services.ts` |
| Miejscowości | `src/data/localSeo.ts` |
| Pytania ogólne | `src/data/faq.ts` |
| Etapy współpracy | `src/data/process.ts` |
| Kolory i kroje pisma | `tailwind.config.ts` |
| Zdjęcia banera i usług | `public/img/` (zachowaj nazwy plików) |

Nowy wpis w `services.ts` lub `localSeo.ts` sam tworzy podstronę, pozycję w menu, stopce i sitemap.

## Publikacja

- **Vercel**: zaimportuj repozytorium, wpisz zmienne, podłącz domenę.
- **Serwer z Node.js**: `npm run build`, potem `npm start` za serwerem pośredniczącym, który przekazuje nagłówki `Host` i `X-Forwarded-For`.

Po publikacji dodaj domenę w Google Search Console i zgłoś `/sitemap.xml`. W Profilu Firmy w Google wpisz tę samą nazwę, adres i telefon co na stronie.

## Prawa do obrazów i krojów pisma

Obrazy w `public/img` i pliki `demo-…` to wizualizacje 3D przygotowane dla tej strony, z tłem z map otoczenia Poly Haven (CC0). Nie przedstawiają prac firmy. Kroje Inter i Sora: licencja OFL (`public/fonts`).
