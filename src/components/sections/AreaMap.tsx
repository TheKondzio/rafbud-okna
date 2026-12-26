"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { localSeoPages } from "@/data/localSeo";
import { btnSecondary } from "@/components/ui/buttonStyles";

/** Położenie podpisów na grafice (1536 × 1024 px): lewa, góra, szerokość, wysokość. */
const podpisy: Record<string, [number, number, number, number]> = {
  Krzeszowice: [356, 122, 194, 46],
  Modlniczka: [714, 122, 185, 46],
  Zielonki: [886, 194, 145, 46],
  Zabierzów: [498, 219, 170, 47],
  Niepołomice: [1151, 353, 206, 50],
  Skawina: [542, 449, 164, 49],
  Wieliczka: [988, 480, 174, 49],
  Mogilany: [752, 536, 166, 49],
  Wadowice: [324, 611, 176, 48],
  Andrychów: [103, 646, 190, 49],
  "Kalwaria Zebrzydowska": [445, 696, 422, 114],
  Myślenice: [930, 763, 190, 50],
};

/** Mapa obszaru z linkami do miejscowości; mapa Google ładuje się dopiero po kliknięciu (szybkość i prywatność). */
export function AreaMap() {
  const [google, setGoogle] = useState(false);
  const okno = useRef<HTMLDivElement>(null);
  // Na telefonie mapa jest szersza niż ekran. Zaczynamy od Krakowa i Kalwarii.
  useEffect(() => {
    const el = okno.current;
    if (el) el.scrollLeft = el.scrollWidth * 0.46 - el.clientWidth / 2;
  }, []);

  if (google)
    return (
      <iframe
        src={site.googleMapEmbed}
        title="Mapa Google: Kraków i okolice, obszar działania RAF-BUD"
        className="aspect-[5/4] w-full border-0 sm:aspect-[3/2]"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    );
  return (
    <div className="relative self-start overflow-hidden rounded border border-ink-800 bg-ink-900">
      <div ref={okno} tabIndex={0} role="region" aria-label="Mapa obszaru działania" className="overflow-x-auto overscroll-x-contain">
        <div className="relative aspect-[3/2] w-[43rem] sm:w-full">
          <Image src="/img/mapa-krakow-i-okolice.jpg" alt="Mapa obszaru działania RAF-BUD: Kraków, okoliczne miejscowości i baza w Kalwarii Zebrzydowskiej" fill sizes="(min-width: 1280px) 700px, (min-width: 640px) 100vw, 690px" className="object-cover" />
          {localSeoPages.map((p) => {
            const b = podpisy[p.city];
            if (!b) return null;
            const [x, y, w, h] = b;
            return (
              <Link
                key={p.slug}
                href={`/${p.slug}`}
                aria-label={`Okna ${p.city}`}
                style={{ left: `${x / 15.36}%`, top: `${(y - 12) / 10.24}%`, width: `${w / 15.36}%`, height: `${(h + 24) / 10.24}%` }}
                className="absolute rounded-lg transition-colors hover:bg-accent-light/30"
              />
            );
          })}
        </div>
      </div>
      <p className="border-t border-ink-800 px-4 pt-3 text-sm text-paper-300 sm:hidden">Przesuń mapę palcem, żeby zobaczyć całość.</p>
      <div className="flex flex-wrap items-center gap-4 p-4 sm:border-t sm:border-ink-800">
        <button type="button" onClick={() => setGoogle(true)} className={btnSecondary}>Pokaż mapę Google</button>
        <p className="text-sm text-paper-400 sm:flex-1">Po kliknięciu połączysz się z&nbsp;Google, które może zapisać pliki cookies.</p>
      </div>
    </div>
  );
}
