import { AskLink, PhoneLink } from "@/components/ui/ContactLinks";
import { btnPrimary, btnSecondary } from "@/components/ui/buttonStyles";
import { IconPhone } from "@/components/ui/icons";

export function CtaBand({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-start gap-5 rounded border border-ink-800 bg-ink-900 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <p className="font-display text-xl font-semibold text-paper-100">{title}</p>
      <div className="flex shrink-0 flex-wrap gap-3">
        <PhoneLink place="baner" className={btnSecondary}><IconPhone className="h-4 w-4" /> Zadzwoń teraz</PhoneLink>
        <AskLink className={btnPrimary}>Zapytaj o&nbsp;wycenę</AskLink>
      </div>
    </div>
  );
}
