import { PhoneLink, WhatsAppLink } from "@/components/ui/ContactLinks";
import { IconPhone, IconWhatsapp } from "@/components/ui/icons";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

const kolo = "flex h-14 w-14 items-center justify-center rounded-full text-white shadow-[0_8px_20px_rgb(0_0_0/0.35)] transition-transform hover:scale-105 active:scale-95";

/** Dwa pływające przyciski w prawym dolnym rogu: WhatsApp i telefon. */
export function StickyMobileCta() {
  return (
    <div className="fixed bottom-[calc(1.5rem+env(safe-area-inset-bottom))] right-5 z-40 flex flex-col gap-3 lg:right-6">
      <WhatsAppLink place="przycisk-plywajacy" label="Napisz na WhatsApp" className={cn(kolo, "bg-whatsapp")}>
        <IconWhatsapp className="h-7 w-7" />
      </WhatsAppLink>
      <PhoneLink place="przycisk-plywajacy" label={`Zadzwoń: ${site.phone}`} className={cn(kolo, "bg-accent")}>
        <IconPhone className="h-6 w-6" />
      </PhoneLink>
    </div>
  );
}
