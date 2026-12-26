import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal/LegalPage";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Polityka cookies",
  description: "Jakich plików cookies używa strona RAF-BUD, kiedy ładują się narzędzia Google i jak zmienić lub wycofać zgodę.",
  path: "/polityka-cookies",
});

export default function PolitykaCookies() {
  const { gtmId } = site.googleTag;
  // Przez Menedżera tagów mogą działać oba narzędzia, więc opisujemy oba.
  const ga4Id = site.googleTag.ga4Id || gtmId;
  const adsId = site.googleTag.adsId || gtmId;
  return (
    <LegalPage title="Polityka cookies" path="/polityka-cookies">
      <h2>Czym są cookies</h2>
      <p>To małe pliki tekstowe, które przeglądarka zapisuje na Twoim urządzeniu. Służą między innymi do zapamiętywania ustawień i&nbsp;tworzenia statystyk.</p>

      <h2>Co zapisuje ta strona</h2>
      <p>Publiczna część strony działa bez własnych plików cookies. Panel administracyjny, dostępny tylko dla osób prowadzących stronę, używa cookies sesji logowania.</p>
      <ul>
        {(ga4Id || adsId) && <li><strong>Twój wybór w&nbsp;sprawie zgody</strong> zapisujemy w&nbsp;pamięci przeglądarki (localStorage), żeby nie pytać przy każdej wizycie.</li>}
        {gtmId && <li><strong>Menedżer tagów Google</strong> uruchamia poniższe narzędzia. Ładuje się dopiero po zgodzie.</li>}
        {ga4Id && <li><strong>Google Analytics 4</strong> (cookies _ga i&nbsp;_ga_*) służy do statystyki odwiedzin. Uruchamia się dopiero po zgodzie na analitykę.</li>}
        {adsId && <li><strong>Google Ads</strong> (cookies _gcl_*) służy do pomiaru skuteczności reklam. Uruchamia się dopiero po zgodzie na marketing.</li>}
        <li><strong>Mapa Google</strong> ładuje się dopiero po kliknięciu „Pokaż mapę Google”. Google otrzymuje wtedy Twój adres IP i&nbsp;może zapisać własne cookies.</li>
      </ul>

      {(ga4Id || adsId) && (
        <>
          <h2>Jak zmienić zgodę</h2>
          <p>Kliknij „Ustawienia cookies” w&nbsp;stopce. Możesz tam w&nbsp;każdej chwili zmienić wybór lub wycofać zgodę. Brak zgody nie ogranicza korzystania ze strony.</p>
        </>
      )}

      <h2>Ustawienia przeglądarki</h2>
      <p>Zapisane pliki cookies możesz usunąć lub zablokować w&nbsp;ustawieniach przeglądarki. Informacje o&nbsp;przetwarzaniu danych znajdziesz w&nbsp;<Link href="/polityka-prywatnosci">polityce prywatności</Link>.</p>
    </LegalPage>
  );
}
