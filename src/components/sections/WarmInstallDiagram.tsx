"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";

/** x i y: położenie znacznika na grafice, w procentach. */
const warstwy = [
  { id: "zew", nazwa: "Taśma zewnętrzna", x: 38.6, y: 30.6, opis: "Paroprzepuszczalna. Zatrzymuje deszcz i wiatr, a jednocześnie pozwala złączu wyschnąć." },
  { id: "pianka", nazwa: "Pianka", x: 35.5, y: 46, opis: "Wypełnia szczelinę między ramą a murem i odpowiada za izolację cieplną." },
  { id: "wew", nazwa: "Taśma wewnętrzna", x: 34.8, y: 67, opis: "Paroszczelna. Nie wpuszcza wilgoci z pokoju do środka złącza, więc pianka pozostaje sucha." },
] as const;
type Id = (typeof warstwy)[number]["id"];

/** Przekrój złącza okna z murem. Numery na grafice odpowiadają pozycjom na liście. */
export function WarmInstallDiagram() {
  const [akt, setAkt] = useState<Id>("pianka");
  const numer = (w: Id) => cn("grid shrink-0 place-items-center rounded-full border-2 font-display font-bold transition-colors", akt === w ? "border-white bg-accent text-white" : "border-accent-light bg-ink-950 text-paper-100");

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
      {/* Na telefonie widać lewą, najważniejszą część grafiki, żeby podpisy były czytelne. */}
      <div className="relative aspect-square overflow-hidden rounded border border-ink-800 bg-ink-900 sm:aspect-[3/2]">
        <div className="absolute inset-y-0 left-0 aspect-[3/2]">
          <Image src="/img/przekroj-montazu-okna.jpg" alt="Przekrój okna zamontowanego w ścianie: ocieplenie, mur, pianka, rama ze skrzydłem i szyby" fill sizes="(min-width: 1280px) 690px, (min-width: 640px) 100vw, 150vw" className="object-cover" />
          {warstwy.map((w, i) => (
            <button key={w.id} type="button" tabIndex={-1} aria-hidden onClick={() => setAkt(w.id)} onMouseEnter={() => setAkt(w.id)} style={{ left: `${w.x}%`, top: `${w.y}%` }} className={cn(numer(w.id), "absolute h-8 w-8 -translate-x-1/2 -translate-y-1/2 text-sm shadow-lg shadow-ink-950")}>
              {i + 1}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-ink-700">
        {warstwy.map((w, i) => (
          <button key={w.id} type="button" aria-pressed={akt === w.id} onClick={() => setAkt(w.id)} onMouseEnter={() => setAkt(w.id)} className="flex w-full gap-4 border-b border-ink-700 py-5 text-left">
            <span className={cn(numer(w.id), "h-8 w-8 text-sm")} aria-hidden>{i + 1}</span>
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
