import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { siteUrl } from "@/data/site";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: `${siteUrl}${item.href}` } : {}),
    })),
  };

  return (
    <nav aria-label="Okruszki nawigacyjne" className="border-b border-ink-800 bg-ink-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Container>
        <ol className="flex flex-wrap items-center gap-1.5 py-1 text-xs text-paper-400">
          {items.map((item, index) => (
            <li key={item.label} className="flex items-center gap-1.5">
              {index > 0 && <span aria-hidden="true">/</span>}
              {item.href && index < items.length - 1 ? (
                <Link href={item.href} className="-my-1 inline-block py-3 hover:text-paper-200">
                  {item.label}
                </Link>
              ) : (
                <span className="text-paper-300" aria-current="page">
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </Container>
    </nav>
  );
}
