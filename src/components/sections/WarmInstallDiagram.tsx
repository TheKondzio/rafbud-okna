"use client";

import { useState } from "react";

const warstwy = [
  { id: "zew", nazwa: "Taśma zewnętrzna", kolor: "#7cbcff", opis: "Paroprzepuszczalna. Zatrzymuje deszcz i wiatr, a jednocześnie pozwala złączu wyschnąć." },
  { id: "pianka", nazwa: "Pianka", kolor: "#f0c66b", opis: "Wypełnia szczelinę między ramą a murem i odpowiada za izolację cieplną." },
  { id: "wew", nazwa: "Taśma wewnętrzna", kolor: "#ff9d7a", opis: "Paroszczelna. Nie wpuszcza wilgoci z pokoju do środka złącza, więc pianka pozostaje sucha." },
] as const;
type Id = (typeof warstwy)[number]["id"];

/** Interaktywny przekrój złącza okna z murem (rzut z góry). */
export function WarmInstallDiagram() {
  const [akt, setAkt] = useState<Id>("wew");
  const st = (id: Id) => ({ opacity: akt === id ? 1 : 0.38, transition: "opacity .25s" });
  const k = Object.fromEntries(warstwy.map((w) => [w.id, w.kolor])) as Record<Id, string>;

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
      <svg viewBox="0 0 640 400" className="w-full rounded border border-ink-800 bg-ink-900" role="img" aria-label="Przekrój okna zamontowanego w ścianie: taśma zewnętrzna, pianka i taśma wewnętrzna w złączu między ramą a murem">
        <defs>
          <pattern id="mur" width="26" height="26" patternUnits="userSpaceOnUse">
            <rect width="26" height="26" fill="#3a2c27" />
            <path d="M4 4h7v7H4zM15 4h7v7h-7zM4 15h7v7H4zM15 15h7v7h-7z" fill="#241c19" />
          </pattern>
          <pattern id="styropian" width="12" height="12" patternUnits="userSpaceOnUse">
            <rect width="12" height="12" fill="#4a555c" />
            <circle cx="3" cy="3" r="1.600" fill="#5f6c74" /><circle cx="9" cy="8" r="1.600" fill="#5f6c74" />
          </pattern>
        </defs>
        <rect x="0" y="62" width="262" height="12" fill="#8b979f" />
        <path d="M0 74h262v58H0z" fill="url(#styropian)" />
        <path d="M0 132h224v196H0z" fill="url(#mur)" />
        <path d="M0 328h240v12H0z" fill="#8b979f" />
        {/* rama */}
        <g stroke="#dfe6ea" strokeWidth="3" fill="#1d252b">
          <path d="M256 150h92v36h-16v58h-76z" />
          <path d="M338 194h92v34h-18v46h-74z" />
        </g>
        <g stroke="#7f8d96" strokeWidth="2" fill="none">
          <path d="M286 150v94M310 150v94M256 196h76M366 194v80M390 194v80M338 236h74" />
        </g>
        <path d="M336 186h12v8h-12zM326 244h12v12h-12z" fill="#0a0d0f" stroke="#5b6870" />
        {/* szyby */}
        <g fill="#7cbcff" fillOpacity=".38" stroke="#b9dcff" strokeWidth="1.500">
          <path d="M416 200h224v7H416zM416 217h224v7H416zM416 234h224v7H416z" />
        </g>
        <path d="M418 207h12v10h-12zM418 224h12v10h-12z" fill="#5b6870" />
        {/* złącze */}
        <g style={st("pianka")}>
          <path d="M226 156q8-5 28-2v86q-16 5-28 0 4-20 0-40 5-22 0-44z" fill={k.pianka} />
          <path d="M232 168q8 4 14 0M234 192q7 5 15 1M231 214q9 4 16 0" stroke="#b98a2c" strokeWidth="2" fill="none" />
        </g>
        <path d="M288 144h-32q-26 2-30-8" stroke={k.zew} strokeWidth="8" strokeLinecap="round" fill="none" style={st("zew")} />
        <path d="M290 250h-34q-26 0-28 24v48" stroke={k.wew} strokeWidth="8" strokeLinecap="round" fill="none" style={st("wew")} />
        <g fill="#aab6be" className="text-[26px] sm:text-[17px]" fontWeight="500">
          <text x="622" y="50" textAnchor="end">Na zewnątrz</text>
          <text x="622" y="374" textAnchor="end">W pokoju</text>
        </g>
        <g fill="#f4f7f9" className="text-[26px] sm:text-[17px]" fontWeight="600" stroke="#111318" strokeWidth="6" paintOrder="stroke">
          <text x="24" y="238">Mur</text><text x="24" y="108">Ocieplenie</text><text x="540" y="268">Szyby</text><text x="300" y="306">Rama i skrzydło</text>
        </g>
      </svg>

      <div className="border-t border-ink-700">
        {warstwy.map((w) => (
          <button
            key={w.id}
            type="button"
            aria-pressed={akt === w.id}
            onClick={() => setAkt(w.id)}
            onMouseEnter={() => setAkt(w.id)}
            className="grid w-full grid-cols-[1rem_1fr] gap-x-4 border-b border-ink-700 py-5 text-left"
          >
            <span className="mt-1.5 h-4 w-4" style={{ background: w.kolor, ...st(w.id) }} aria-hidden />
            <span>
              <span className={`text-lg font-display font-semibold ${akt === w.id ? "text-paper-100" : "text-paper-300"}`}>{w.nazwa}</span>
              <span className="mt-1 block text-sm leading-relaxed text-paper-300">{w.opis}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
