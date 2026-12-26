# RAF-BUD – Okna Kraków

Next.js 16, React 19, TypeScript, Tailwind CSS 3. Wymaga Node.js 20.9 lub nowszego.

## Uruchomienie na komputerze

```bash
npm install
npm run dev
```

Otwórz http://localhost:3000.

## Co uzupełnić przed publikacją

1. **Dane firmy: `src/data/site.ts`.** Telefon, e-mail i miejscowość są wpisane. Uzupełnij pełną nazwę, ulicę, kod i NIP. Domena, godziny, profile, link do opinii, Menedżer tagów, GA4 i Search Console są w tym samym pliku.
2. **Formularz: `.env.local`** (wzór: `.env.example`; na serwerze: Environment Variables).
   - Domena strony jest w `src/data/site.ts` (pole `domain`). Sprawdź ją przed publikacją, bo trafia do Google.
   - Formularz: wpisz `SMTP_PASS` (hasło do skrzynki). Adres i serwer są w `src/data/site.ts`. Zamiast tego możesz podać własny adres Formspree. Bez tego klient widzi komunikat, że zapytanie nie zostało wysłane. Zdjęcia (do 5, razem do 4 MB) przychodzą jako załączniki tylko przy SMTP.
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

## Google

- **Menedżer tagów albo GA4:** wpisz `gtmId` **albo** `ga4Id` w `src/data/site.ts`. Baner zgody pojawi się sam. Bez zgody nic nie jest wysyłane.
- **Zdarzenia:** `generate_lead` (wysłany formularz), `click_to_call` (telefon), `cta_click` (przycisk wyceny), `click_email`, `click_whatsapp`, `form_start`.
- **Opinie:** wpisz `googleReviewUrl`. Adres `/opinia` (z kodu QR) przekieruje klienta do Google. Bez linku prowadzi na stronę kontaktu.

## Prawa do obrazów i krojów pisma

Zdjęcia w `public/realizacje` i większość w `public/img` to zdjęcia firmy, bez danych GPS. Wizualizacjami 3D (tło: Poly Haven, CC0) są tylko: `serwis.jpg`, `serwis2.jpg`, `uchylone.jpg`, `krawedz-skrzydla.jpg`. Kroje Inter i Sora: licencja OFL (`public/fonts`).
