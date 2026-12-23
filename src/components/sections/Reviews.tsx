import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StarRating } from "@/components/ui/StarRating";
import { btnSecondary } from "@/components/ui/buttonStyles";
import { site } from "@/data/site";
import { pobierzOpinie } from "@/lib/reviews";

/** Prawdziwe opinie z Google (Places API). Bez konfiguracji pokazuje neutralną zapowiedź, bez ocen. */
export async function Reviews() {
  const o = await pobierzOpinie();
  const link = o?.link || site.social.google;
  return (
    <section id="opinie" className="bg-ink-900/40 py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="Opinie" title="Opinie klientów" />
        {o ? (
          <>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <span className="font-display text-4xl font-bold">{o.srednia.toLocaleString("pl-PL", { minimumFractionDigits: 1 })}</span>
              <StarRating rating={o.srednia} />
              <span className="text-sm text-paper-300">Google, liczba opinii: {o.liczba}</span>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {o.lista.map((r) => (
                <figure key={r.autor + r.kiedy} className="flex flex-col rounded border border-ink-800 bg-ink-900 p-6">
                  <StarRating rating={r.ocena} />
                  <blockquote className="my-5 text-sm leading-relaxed text-paper-200">{r.tekst}</blockquote>
                  <figcaption className="mt-auto text-xs text-paper-400">
                    {r.link ? <a href={r.link} rel="noopener nofollow" target="_blank" className="text-sm font-semibold text-paper-100 hover:text-accent-light">{r.autor}</a> : <span className="text-sm font-semibold text-paper-100">{r.autor}</span>}
                    <span className="mt-0.5 block">{r.kiedy}, opinia z&nbsp;Google</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </>
        ) : (
          <div className="mt-8 rounded border border-dashed border-ink-600 bg-ink-900/50 px-6 py-12 text-center">
            <p className="font-display text-lg font-semibold text-paper-100">Tutaj pokażemy opinie z&nbsp;naszego Profilu Firmy w&nbsp;Google</p>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-paper-300">Publikujemy tylko prawdziwe oceny, wystawione przez klientów w&nbsp;Google.</p>
          </div>
        )}
        {link && <a href={link} target="_blank" rel="noopener noreferrer" className={`${btnSecondary} mt-6`}>Zobacz profil w&nbsp;Google</a>}
      </Container>
    </section>
  );
}
