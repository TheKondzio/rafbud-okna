import { services } from "@/data/services";
import { localSeoPages } from "@/data/localSeo";
import type { NavItem } from "@/types";

export const navLinks: NavItem[] = [
  { label: "Usługi", href: "/uslugi", children: services.map((s) => ({ label: s.navLabel, href: `/${s.slug}` })) },
  { label: "Realizacje", href: "/realizacje" },
  { label: "Jak działamy", href: "/#jak-dzialamy" },
  { label: "Obszar działania", href: "/obszar-dzialania", children: localSeoPages.map((p) => ({ label: p.city, href: `/${p.slug}` })) },
  { label: "FAQ", href: "/faq" },
  { label: "Kontakt", href: "/kontakt" },
];
