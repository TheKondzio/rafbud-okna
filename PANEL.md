# Panel /admin: konfiguracja (jednorazowo, około 20 minut)

1. **Projekt.** Załóż konto na supabase.com i kliknij „New project”. Region: Frankfurt. Załóż osobny projekt dla RAF-BUD, nie używaj projektu innej strony.
2. **Baza.** SQL Editor → New query. Wklej `supabase/schema.sql` do nagłówka „STORAGE” i kliknij Run.
3. **Zdjęcia.** Storage → New bucket, nazwa dokładnie `realizacje`, Public: tak. Wróć do SQL Editor i uruchom końcówkę pliku, od nagłówka „STORAGE”.
4. **Konto.** Authentication → Users → Add user (zaznacz „Auto Confirm User”). Nowe konto nie ma uprawnień, więc nadaj je w SQL Editor:
   ```sql
   update public.profiles set role = 'admin' where email = 'twoj@email.pl';
   ```
   Rola `editor` pozwala dodawać i edytować, ale nie usuwać.
5. **Rejestracja.** W ustawieniach Authentication wyłącz możliwość samodzielnego zakładania kont.
6. **Klucze.** Skopiuj Project URL i publiczny klucz „anon” do `NEXT_PUBLIC_SUPABASE_URL` i `NEXT_PUBLIC_SUPABASE_ANON_KEY` (w `.env.local` i na serwerze), a potem opublikuj stronę ponownie. Klucza `service_role` nigdzie nie wklejaj.
7. **Sprawdzenie.** Wejdź na `/admin/login` → „Dodaj realizację” → dodaj zdjęcie główne → status „Opublikowana” → sprawdź `/realizacje`.
