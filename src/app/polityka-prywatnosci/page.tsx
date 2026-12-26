import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal/LegalPage";
import { addressLine, site, whatsappHref } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Polityka prywatności",
  description: "Jak RAF-BUD przetwarza dane z formularza wyceny, komu je przekazuje, jak długo je przechowuje i jakie masz prawa.",
  path: "/polityka-prywatnosci",
});

/** Wzór dopasowany do działania strony. Przed publikacją uzupełnij site.ts i skonsultuj treść z prawnikiem. */
export default function PolitykaPrywatnosci() {
  const complete = Boolean(site.legalName && site.email && site.address.street);
  return (
    <LegalPage
      title="Polityka prywatności"
      path="/polityka-prywatnosci"
      // Przypomnienie dla właściciela. Widać je tylko przy pracy nad stroną, nigdy na opublikowanej.
      notice={process.env.NODE_ENV !== "production" && !complete && <>Dokument jest niekompletny. Uzupełnij pełną nazwę, adres i&nbsp;e-mail firmy w&nbsp;pliku src/data/site.ts, zanim opublikujesz stronę.</>}
    >
      <h2>Kto odpowiada za Twoje dane</h2>
      <p>
        Administratorem danych jest {site.legalName || site.name}
        {addressLine && `, ${addressLine}`}
        {site.nip && `, NIP ${site.nip}`}.
        {site.email && <> W&nbsp;sprawach dotyczących danych napisz na adres <a href={`mailto:${site.email}`}>{site.email}</a>.</>}
        {site.phone && <> Możesz też zadzwonić: {site.phone}.</>}
      </p>

      <h2>Jakie dane zbieramy i&nbsp;po co</h2>
      <ul>
        <li><strong>Formularz wyceny:</strong> imię i&nbsp;nazwisko, numer telefonu, miejscowość, rodzaj usługi, treść wiadomości i&nbsp;zdjęcia, jeśli je dołączysz. Używamy ich, żeby odpowiedzieć i&nbsp;przygotować wycenę. Podstawą jest Twoja zgoda (art. 6 ust. 1 lit. a RODO) oraz działania przed zawarciem umowy podejmowane na Twoje żądanie (art. 6 ust. 1 lit. b RODO).</li>
        <li><strong>Telefon i&nbsp;e-mail:</strong> dane podane w&nbsp;rozmowie lub wiadomości przetwarzamy w&nbsp;tym samym celu.</li>
        {whatsappHref && <li><strong>WhatsApp:</strong> jeśli do nas napiszesz, zobaczymy Twój numer, nazwę profilu i&nbsp;treść wiadomości. Użyjemy ich, żeby odpowiedzieć. Dane przetwarza też WhatsApp Ireland Limited na własnych zasadach.</li>}
        <li><strong>Bezpieczeństwo:</strong> serwer przetwarza adres IP, żeby ograniczać spam i&nbsp;nadużycia. To nasz prawnie uzasadniony interes (art. 6 ust. 1 lit. f RODO).</li>
        <li><strong>Realizacja zlecenia:</strong> gdy zawrzemy umowę, przetwarzamy dane potrzebne do jej wykonania i&nbsp;rozliczenia (art. 6 ust. 1 lit. b i&nbsp;c RODO).</li>
      </ul>
      <p>Podanie danych jest dobrowolne, ale bez numeru telefonu nie będziemy mogli odpowiedzieć na zapytanie.</p>

      <h2>Komu przekazujemy dane</h2>
      <p>Dane mogą przetwarzać w&nbsp;naszym imieniu dostawcy hostingu, poczty elektronicznej i&nbsp;obsługi formularza oraz biuro rachunkowe, jeżeli dojdzie do zlecenia. Nie sprzedajemy danych i&nbsp;nie podejmujemy na ich podstawie zautomatyzowanych decyzji.</p>

      <h2>Jak długo je przechowujemy</h2>
      <p>Zapytania usuwamy, gdy nie są już potrzebne do kontaktu w&nbsp;sprawie wyceny albo gdy wycofasz zgodę. Dane związane z&nbsp;umową przechowujemy przez okres wymagany przepisami podatkowymi i&nbsp;do czasu przedawnienia roszczeń.</p>

      <h2>Twoje prawa</h2>
      <p>Masz prawo do dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia oraz do sprzeciwu. Zgodę możesz wycofać w&nbsp;każdej chwili, co nie wpływa na zgodność z&nbsp;prawem wcześniejszego przetwarzania. Możesz też złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych.</p>

      <h2>Cookies</h2>
      <p>Zasady używania plików cookies opisuje <Link href="/polityka-cookies">polityka cookies</Link>.</p>
    </LegalPage>
  );
}
