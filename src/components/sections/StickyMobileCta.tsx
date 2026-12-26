import { AskLink, PhoneLink } from "@/components/ui/ContactLinks";
import { IconPhone } from "@/components/ui/icons";

/** Przyklejony dolny pasek na telefonie i tablecie. */
export function StickyMobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-ink-700 bg-ink-950 pb-[env(safe-area-inset-bottom)] lg:hidden">
      <PhoneLink place="pasek-mobilny" className="flex items-center justify-center gap-2 py-4 text-sm font-bold tracking-wide text-paper-100">
        <IconPhone className="h-5 w-5" /> ZADZWOŃ
      </PhoneLink>
      <AskLink place="pasek-mobilny" className="flex items-center justify-center bg-accent py-4 text-sm font-bold tracking-wide text-white">DARMOWA WYCENA</AskLink>
    </div>
  );
}
