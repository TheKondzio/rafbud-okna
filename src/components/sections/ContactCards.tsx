import { EmailLink, PhoneLink, WhatsAppLink } from "@/components/ui/ContactLinks";
import { IconMail, IconPhone, IconPin, IconWhatsapp } from "@/components/ui/icons";
import { addressLine, site } from "@/data/site";

const card = "flex items-center gap-4 rounded border border-ink-800 bg-ink-900 p-5 transition-colors hover:border-accent/60";
const icon = "flex h-11 w-11 shrink-0 items-center justify-center rounded bg-ink-800 text-accent-light";

export function ContactCards() {
  return (
    <div className="flex flex-col gap-4">
      {site.phone ? (
        <PhoneLink place="kontakt" className="flex items-center gap-4 rounded bg-accent p-5 sm:gap-5 sm:p-6 text-white shadow-lg shadow-accent/20 transition-colors hover:bg-accent-dark">
          <IconPhone className="h-9 w-9 shrink-0" />
          <span>
            <span className="block text-sm font-semibold">Zadzwoń teraz</span>
            <span className="block whitespace-nowrap font-display text-lg font-bold min-[380px]:text-xl sm:text-2xl">{site.phone}</span>
            {site.hours && <span className="mt-1 block text-sm">{site.hours}</span>}
          </span>
        </PhoneLink>
      ) : (
        <p className="flex items-center gap-5 rounded border border-dashed border-accent-light p-6 text-sm leading-relaxed text-paper-200">
          <IconPhone className="h-9 w-9 shrink-0 text-accent-light" />
          Miejsce na duży przycisk telefoniczny. Pojawi się po wpisaniu numeru w&nbsp;pliku src/data/site.ts.
        </p>
      )}
      <WhatsAppLink place="kontakt" className={card}>
        <span className={icon}><IconWhatsapp className="h-6 w-6 text-whatsapp" /></span>
        <span>
          <span className="block font-medium">Napisz na WhatsApp</span>
          <span className="block text-sm text-paper-300">Możesz od razu wysłać zdjęcia okien</span>
        </span>
      </WhatsAppLink>
      {site.email && (
        <EmailLink place="kontakt" className={card}>
          <span className={icon}><IconMail className="h-5 w-5" /></span>
          <span className="break-all font-medium">{site.email}</span>
        </EmailLink>
      )}
      <div className={card}>
        <span className={icon}><IconPin className="h-5 w-5" /></span>
        <span>
          <span className="block text-sm text-paper-300">Nasza baza</span>
          <span className="block font-medium">{addressLine}</span>
        </span>
      </div>
      <div className="rounded border border-ink-800 bg-ink-900 p-5 text-sm leading-relaxed text-paper-300">
        <p className="font-display text-base font-semibold text-paper-100">Co przyspieszy wycenę</p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-accent-light">
          <li>liczba okien i&nbsp;przybliżone wymiary,</li>
          <li>przy serwisie: opis usterki i&nbsp;producent okuć,</li>
          <li>miejscowość i&nbsp;piętro,</li>
          <li>zdjęcia okien, najlepiej jedno z&nbsp;daleka i&nbsp;jedno z&nbsp;bliska.</li>
        </ul>
      </div>
    </div>
  );
}
