import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { navLinks } from "@/data/nav";
import { services } from "@/data/services";
import { localSeoPages } from "@/data/localSeo";
import { addressLine, site, whatsappHref } from "@/data/site";
import { AskLink, PhoneLink, EmailLink, WhatsAppLink } from "@/components/ui/ContactLinks";
import { Logo } from "@/components/layout/Logo";
import { CookieSettingsLink } from "@/components/cookies/CookieSettingsLink";

const heading = "text-sm font-semibold uppercase tracking-wider text-paper-100";
const socials = [["Facebook", site.social.facebook], ["Instagram", site.social.instagram], ["Google", site.social.google]].filter(([, href]) => href);

function FooterList({ title, links, twoColumns }: { title: string; links: { href: string; label: string }[]; twoColumns?: boolean }) {
  return (
    <div>
      <p className={heading}>{title}</p>
      <ul className={twoColumns ? "mt-2 grid grid-cols-2 gap-x-4 lg:mt-4 lg:gap-y-2" : "mt-2 lg:mt-4 lg:space-y-2"}>
        {links.map((l) => <li key={l.href}><Link href={l.href} className="block py-2.5 text-sm text-paper-400 hover:text-paper-200 lg:py-0">{l.label}</Link></li>)}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-ink-800 bg-ink-950">
      <Container className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1.4fr_1fr_1fr] lg:gap-8 py-14">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper-400">Sprzedaż, montaż i&nbsp;serwis okien w&nbsp;Krakowie i&nbsp;okolicach.</p>
        </div>

        <FooterList title="Usługi" links={services.map((s) => ({ href: `/${s.slug}`, label: s.navLabel }))} />
        <FooterList title="Obszar działania" links={[{ href: "/", label: "Kraków" }, ...localSeoPages.map((p) => ({ href: `/${p.slug}`, label: p.city }))]} twoColumns />
        <FooterList title="Nawigacja" links={navLinks} />

        <div>
          <p className={heading}>Kontakt</p>
          <ul className="mt-2 text-sm lg:mt-4 lg:space-y-2 text-paper-400">
            {site.phone && <li><PhoneLink place="stopka" className="inline-block py-2.5 lg:py-0 font-semibold text-paper-100 hover:text-accent-light">{site.phone}</PhoneLink></li>}
            {site.email && <li><EmailLink place="stopka" className="inline-block py-2.5 lg:py-0 break-all hover:text-paper-200" /></li>}
            {whatsappHref && <li><WhatsAppLink place="stopka" className="inline-block py-2.5 lg:py-0 hover:text-paper-200">WhatsApp</WhatsAppLink></li>}
            {addressLine && <li className="py-2.5 lg:py-0">Baza: {addressLine}</li>}
            {site.nip && <li>NIP {site.nip}</li>}
            <li><AskLink className="inline-block py-2.5 lg:py-0 font-semibold text-accent-light hover:text-paper-100">Zapytaj o&nbsp;wycenę</AskLink></li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-4">
            {socials.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="text-sm text-paper-400 hover:text-paper-200">{label}</a>)}
          </div>
        </div>
      </Container>

      <div className="border-t border-ink-800">
        <Container className="flex flex-col gap-3 py-6 text-xs text-paper-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <div className="flex flex-wrap gap-x-6">
            <Link href="/polityka-prywatnosci" className="py-3 hover:text-paper-200 lg:py-0">
              Polityka prywatności
            </Link>
            <Link href="/polityka-cookies" className="py-3 hover:text-paper-200 lg:py-0">
              Polityka cookies
            </Link>
            <CookieSettingsLink className="py-3 lg:py-0 hover:text-paper-200" />
          </div>
        </Container>
      </div>
    </footer>
  );
}
