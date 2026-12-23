"use client";

import { useState } from "react";
import { site } from "@/data/site";
import { allCities as cities, krakow as krk } from "@/data/localSeo";
import { btnSecondary } from "@/components/ui/buttonStyles";

const X = (lon: number) => ((lon - 19.24) / 1.1) * 1000;
const Y = (lat: number) => ((50.2 - lat) / 0.42) * 600;
/** Położenie podpisu względem punktu: [dx, dy, wyrównanie] */
const podpis: Record<string, [number, number, "start" | "end" | "middle"]> = {
  Kraków: [22, 12, "start"],
  Zabierzów: [-14, 8, "end"],
  Modlniczka: [0, -18, "middle"],
  Zielonki: [14, 8, "start"],
  Mogilany: [14, 8, "start"],
  Andrychów: [-34, 36, "start"],
  Skawina: [-14, 8, "end"],
  Krzeszowice: [0, -18, "middle"],
};
/** Na małym ekranie podpisujemy tylko miejscowości, które się nie zasłaniają; pełna lista jest obok mapy. */
const naTelefonie = new Set(["Krzeszowice", "Niepołomice", "Myślenice", "Andrychów"]);
const wisla: [number, number][] = [[50.04, 19.2], [50.0, 19.42], [49.985, 19.55], [50.0, 19.68], [50.02, 19.8], [50.045, 19.9], [50.052, 19.95], [50.035, 20.03], [50.055, 20.14], [50.06, 20.24], [50.1, 20.4]];

/** Schemat obszaru; mapa Google ładuje się dopiero po kliknięciu (szybkość i prywatność). */
export function AreaMap() {
  const [google, setGoogle] = useState(false);
  if (google)
    return (
      <iframe
        src={site.googleMapEmbed}
        title="Mapa Google: Kraków i okolice, obszar działania RAF-BUD"
        className="aspect-[5/4] w-full border-0 sm:aspect-[5/3]"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    );
  return (
    <div className="relative self-start overflow-hidden rounded border border-ink-800 bg-ink-900">
      <svg viewBox="0 0 1000 600" className="block aspect-[5/4] w-full sm:aspect-[5/3]" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Schemat obszaru działania: Kraków i miejscowości w okolicy">
        <polyline points={wisla.map(([a, b]) => `${X(b)},${Y(a)}`).join(" ")} fill="none" stroke="#1f6bff" strokeOpacity=".45" strokeWidth="9" strokeLinejoin="round" />
        {cities.slice(1).map((m) => (
          <line key={m.city} x1={X(krk.lon)} y1={Y(krk.lat)} x2={X(m.lon)} y2={Y(m.lat)} stroke="#46525a" strokeWidth="2" />
        ))}
        {cities.map((m, i) => {
          const [dx, dy, kotwica] = podpis[m.city] ?? [0, 34, "middle"];
          return (
            <g key={m.city}>
              {i === 0 ? <rect x={X(m.lon) - 14} y={Y(m.lat) - 14} width="28" height="28" fill="#1f6bff" stroke="#f4f7f9" strokeWidth="4" /> : <circle cx={X(m.lon)} cy={Y(m.lat)} r="7" fill="#7cbcff" />}
              <text
                x={X(m.lon) + dx}
                y={Y(m.lat) + dy}
                textAnchor={kotwica}
                fill="#f4f7f9"
                stroke="#111318"
                strokeWidth="6"
                paintOrder="stroke"
                className={i === 0 ? "text-[44px] font-bold" : `text-[36px] sm:text-[22px] ${naTelefonie.has(m.city) ? "" : "max-sm:hidden"}`}
              >
                {m.city}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="flex flex-wrap items-center gap-4 border-t border-ink-800 p-4">
        <button type="button" onClick={() => setGoogle(true)} className={btnSecondary}>Pokaż mapę Google</button>
        <p className="text-sm text-paper-400 sm:flex-1">Po kliknięciu połączysz się z&nbsp;Google, które może zapisać pliki cookies.</p>
      </div>
    </div>
  );
}
