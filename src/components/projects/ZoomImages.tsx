"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox, type LightboxImage } from "@/components/projects/Lightbox";

/** Zdjęcia na podstronie realizacji: pierwsze duże, reszta w siatce, każde z powiększeniem. */
export function ZoomImages({ images }: { images: LightboxImage[] }) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {images.map((im, i) => (
          <button key={im.src} type="button" onClick={() => setIndex(i)} aria-label={`Powiększ: ${im.alt}`} className={`relative overflow-hidden rounded border border-ink-800 bg-ink-900 ${i === 0 ? "col-span-full aspect-[16/9]" : "aspect-[4/3]"}`}>
            <Image src={im.src} alt={im.alt} fill sizes={i === 0 ? "(min-width: 1280px) 1216px, 100vw" : "(min-width: 640px) 33vw, 50vw"} className="object-cover" />
          </button>
        ))}
      </div>
      <Lightbox images={images} index={index} onChange={setIndex} />
    </>
  );
}
