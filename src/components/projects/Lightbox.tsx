"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { IconChevronDown, IconClose } from "@/components/ui/icons";

export type LightboxImage = { src: string; alt: string; demo?: boolean };

export function Lightbox({ images, index, onChange }: { images: LightboxImage[]; index: number | null; onChange: (i: number | null) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef(0);
  const current = index === null ? undefined : images[index];
  const move = (d: number) => index !== null && onChange((index + d + images.length) % images.length);

  useEffect(() => {
    if (index !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [index]);

  const arrow = "absolute top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded bg-ink-950/80 hover:text-accent-light";
  return (
    <dialog
      ref={dialog}
      aria-label="Powiększone zdjęcie"
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink-950/95 p-0 text-paper-100 backdrop:bg-ink-950/80"
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
      onTouchStart={(e) => {
        touchX.current = e.touches[0]?.clientX ?? 0;
      }}
      onTouchEnd={(e) => {
        const d = (e.changedTouches[0]?.clientX ?? 0) - touchX.current;
        if (Math.abs(d) > 60) move(d < 0 ? 1 : -1);
      }}
    >
      {current && index !== null && (
        <div className="grid h-full grid-rows-[auto_1fr_auto]">
          <div className="flex items-center justify-between p-3 pl-5 text-sm">
            <p>{index + 1} z {images.length}</p>
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Zamknij" className="grid h-12 w-12 place-items-center hover:text-accent-light"><IconClose className="h-6 w-6" /></button>
          </div>
          <div className="relative min-h-0" onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}>
            <Image key={current.src} src={current.src} alt={current.alt} fill sizes="100vw" className="pointer-events-none object-contain" />
            {images.length > 1 && (
              <>
                <button type="button" onClick={() => move(-1)} aria-label="Poprzednie zdjęcie" className={`${arrow} left-2`}><IconChevronDown className="h-6 w-6 rotate-90" /></button>
                <button type="button" onClick={() => move(1)} aria-label="Następne zdjęcie" className={`${arrow} right-2`}><IconChevronDown className="h-6 w-6 -rotate-90" /></button>
              </>
            )}
          </div>
          <p className="p-5 text-center text-sm">{current.alt}{current.demo && " (wizualizacja, nie realizacja firmy)"}</p>
        </div>
      )}
    </dialog>
  );
}
