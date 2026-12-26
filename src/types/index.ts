export type FaqItem = { question: string; answer: string };
export type Highlight = { title: string; description: string };

export type Service = {
  slug: string; // adres podstrony: /<slug>
  navLabel: string;
  onHomepage: boolean;
  tileTitle: string;
  tileDescription: string;
  image: string;
  imageAlt: string;
  heroTitle: string;
  heroSubtitle: string;
  metaTitle: string;
  metaDescription: string;
  scopeTitle: string;
  scope: Highlight[];
  benefits: string[];
  areaNote: string; // zdanie o obszarze działania
  signs?: { title: string; items: string[] };
  sections: { title: string; paragraphs: string[] }[];
  priceFactors: string[];
  faq: FaqItem[];
  relatedSlugs: string[];
};

export type ProjectCategory =
  | "Montaż w domach"
  | "Wymiana starych okien"
  | "Okna i przeszklenia"
  | "Drzwi tarasowe"
  | "Drzwi wejściowe"
  | "Okna dachowe"
  | "Moskitiery"
  | "Parapety"
  | "Obróbki okienne";

export type ProjectImage = { src: string; alt: string };

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  service?: string;
  city?: string;
  product?: string;
  date?: string;
  description?: string;
  coverImage?: string;
  coverImageAlt?: string;
  images?: ProjectImage[];
  beforeImage?: string;
  beforeImageAlt?: string;
  afterImage?: string;
  afterImageAlt?: string;
  /** Zdjęcie z folderu public/realizacje: bez osobnej podstrony, otwiera się w powiększeniu. */
  local?: boolean;
  /** Wizualizacja demonstracyjna, a nie praca firmy. */
  demo?: boolean;
};

export type NavChild = { label: string; href: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };
