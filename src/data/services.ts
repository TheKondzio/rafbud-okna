import type { Service } from "@/types";

// Jedna usługa = jeden obiekt: kafel, podstrona /<slug>, pozycja w menu, stopce,
// formularzu i sitemap powstają automatycznie. Kolejność tutaj = kolejność na stronie.
// onHomepage: false = usługa jest w menu i w /uslugi, ale bez kafla na stronie głównej.
export const services: Service[] = [
  {
    slug: "sprzedaz-okien-krakow",
    navLabel: "Sprzedaż okien",
    onHomepage: true,
    tileTitle: "Sprzedaż okien",
    tileDescription: "Okna PCV i nowoczesna stolarka okienna dopasowana do Twoich potrzeb.",
    image: "/img/salon.jpg",
    imageAlt: "Salon z dużym antracytowym oknem i wyjściem na taras",
    heroTitle: "Sprzedaż okien w Krakowie",
    heroSubtitle: "Dobieramy okna PCV do budynku i do Twoich potrzeb. Mierzymy, doradzamy i przygotowujemy bezpłatną wycenę.",
    metaTitle: "Sprzedaż okien Kraków – okna PCV z montażem",
    metaDescription: "Okna PCV w Krakowie dobrane do domu lub mieszkania: szyby, kolor, sposób otwierania. Pomiar, doradztwo i bezpłatna wycena RAF-BUD.",
    scopeTitle: "Co ustalamy przed zamówieniem",
    scope: [
      {
        title: "Wymiary i podział",
        description: "Dokładny pomiar i wygodny podział na skrzydła."
      },
      {
        title: "Szyby",
        description: "Dobrane do hałasu, słońca i izolacji cieplnej."
      },
      {
        title: "Kolor",
        description: "Biały, antracyt lub okleina drewnopodobna."
      },
      {
        title: "Sposób otwierania",
        description: "Rozwierno-uchylne, uchylne, stałe i tarasowe."
      },
      {
        title: "Okucia i klamki",
        description: "Mikrowentylacja, klamki z kluczykiem."
      },
      {
        title: "Dodatki",
        description: "Parapety, moskitiery i nawiewniki."
      }
    ],
    sections: [
      {
        title: "Na co patrzeć w ofercie",
        paragraphs: [
          "Porównuj współczynnik Uw, liczony dla całego okna. Im niższy, tym cieplej. Samo Ug opisuje tylko szybę i zawsze wygląda lepiej."
        ]
      }
    ],
    priceFactors: [
      "wymiary i liczba okien",
      "pakiet szybowy",
      "kolor lub okleina",
      "rodzaj okuć i sposób otwierania",
      "montaż, parapety i obróbka, jeśli mają być w zestawie"
    ],
    faq: [
      {
        question: "Czy mogę kupić same okna, bez montażu?",
        answer: "Tak. Wycenimy same okna albo okna z montażem."
      },
      {
        question: "Dwie szyby czy trzy?",
        answer: "W ogrzewanych pomieszczeniach standardem są trzy. Dwie wystarczą zwykle w garażu lub budynku gospodarczym."
      }
    ],
    relatedSlugs: [
      "montaz-okien-krakow",
      "wymiana-okien-krakow",
      "drzwi-balkonowe-krakow"
    ]
  },
  {
    slug: "montaz-okien-krakow",
    navLabel: "Montaż okien",
    onHomepage: true,
    tileTitle: "Montaż okien",
    tileDescription: "Profesjonalny demontaż starych okien i montaż nowych wraz z uszczelnieniem.",
    image: "/img/montaz.jpg",
    imageAlt: "Nowe białe okno osadzone w ścianie z pustaków, z taśmami uszczelniającymi wokół ramy",
    heroTitle: "Montaż okien w Krakowie",
    heroSubtitle: "Demontujemy stare okna, osadzamy nowe i dokładnie je uszczelniamy. Montujemy także w systemie ciepłego montażu.",
    metaTitle: "Montaż okien Kraków – także ciepły montaż",
    metaDescription: "Montaż okien w Krakowie i okolicach: demontaż, osadzenie, uszczelnienie, regulacja. Także ciepły montaż z taśmami. Zapytaj o bezpłatną wycenę.",
    scopeTitle: "Co obejmuje montaż",
    scope: [
      {
        title: "Demontaż",
        description: "Wyjmujemy stare ramy i przygotowujemy otwór."
      },
      {
        title: "Osadzenie",
        description: "Ustawiamy okno w poziomie i w pionie."
      },
      {
        title: "Mocowanie",
        description: "Kotwy lub dyble dobrane do rodzaju ściany."
      },
      {
        title: "Uszczelnienie",
        description: "Pianka, a przy ciepłym montażu także taśmy."
      },
      {
        title: "Regulacja",
        description: "Skrzydła chodzą lekko i równo dociskają."
      },
      {
        title: "Obróbka",
        description: "Możemy od razu wykończyć ościeża i parapety."
      }
    ],
    sections: [
      {
        title: "Czym jest ciepły montaż",
        paragraphs: [
          "Pianka wokół ramy jest chroniona dwiema taśmami: od środka przed wilgocią z pokoju, od zewnątrz przed deszczem i wiatrem. Dzięki temu dłużej pozostaje sucha i ciepła."
        ]
      }
    ],
    priceFactors: [
      "liczba i wymiary okien",
      "rodzaj ściany i piętro",
      "demontaż starych okien",
      "montaż standardowy lub ciepły",
      "zakres obróbki i parapetów"
    ],
    faq: [
      {
        question: "Czy montujecie okna zimą?",
        answer: "Tak, jeśli temperatura mieści się w zakresie podanym przez producenta pianki i taśm. Przy dużym mrozie lepiej przełożyć termin."
      },
      {
        question: "Jak przygotować mieszkanie?",
        answer: "Odsuń meble od okien, zdejmij firany i przykryj podłogę folią."
      }
    ],
    relatedSlugs: [
      "wymiana-okien-krakow",
      "obrobka-okien-krakow",
      "parapety-krakow"
    ]
  },
  {
    slug: "serwis-okien-krakow",
    navLabel: "Serwis okien",
    onHomepage: true,
    tileTitle: "Serwis okien",
    tileDescription: "Regulacja, naprawa okuć, wymiana uszczelek, poprawa szczelności i konserwacja.",
    image: "/img/serwis.jpg",
    imageAlt: "Otwarte skrzydło białego okna z widocznymi okuciami i klamką",
    heroTitle: "Serwis okien w Krakowie",
    heroSubtitle: "Przewiewa, ciężko chodzi albo klamka się blokuje? Często wystarczy serwis zamiast wymiany okna.",
    metaTitle: "Serwis okien Kraków – uszczelki, okucia, klamki",
    metaDescription: "Serwis okien w Krakowie: regulacja, naprawa okuć, wymiana uszczelek i uszczelnianie. Opisz usterkę i zapytaj o bezpłatną wycenę.",
    scopeTitle: "Czym się zajmujemy",
    scope: [
      {
        title: "Regulacja",
        description: "Gdy okno trze lub się nie domyka."
      },
      {
        title: "Uszczelki",
        description: "Wymiana na nowe, dopasowane do profilu."
      },
      {
        title: "Naprawa okuć",
        description: "Mechanizmy, zawiasy i klamki."
      },
      {
        title: "Uszczelnianie",
        description: "Poprawa izolacji między ramą a murem."
      },
      {
        title: "Konserwacja",
        description: "Czyszczenie i smarowanie okuć."
      },
      {
        title: "Drzwi balkonowe",
        description: "Ustawianie opadających skrzydeł."
      }
    ],
    signs: {
      title: "Kiedy wezwać serwis",
      items: [
        "czuć chłód przy zamkniętym oknie",
        "skrzydło ociera o ramę lub opada",
        "klamka stawia opór albo kręci się luźno",
        "uszczelka jest twarda lub popękana"
      ]
    },
    sections: [
      {
        title: "Szybki test szczelności",
        paragraphs: [
          "Zamknij okno na kartce papieru. Jeśli da się ją wyciągnąć bez oporu, docisk w tym miejscu jest za słaby."
        ]
      }
    ],
    priceFactors: [
      "liczba okien i skrzydeł",
      "rodzaj usterki",
      "potrzebne części i uszczelki",
      "dostępność okuć danego producenta"
    ],
    faq: [
      {
        question: "Czy opłaca się naprawiać stare okna PCV?",
        answer: "Jeśli profile są proste, a szyby szczelne, zwykle tak."
      },
      {
        question: "Para zbiera się między szybami. Czy to się naprawia?",
        answer: "Pakiet szybowy stracił szczelność. Zwykle można wymienić samą szybę, bez całego okna."
      }
    ],
    relatedSlugs: [
      "regulacja-okien-krakow",
      "naprawa-okien-krakow",
      "drzwi-balkonowe-krakow"
    ]
  },
  {
    slug: "moskitiery-krakow",
    navLabel: "Moskitiery",
    onHomepage: true,
    tileTitle: "Moskitiery",
    tileDescription: "Sprzedaż i montaż moskitier ramkowych, drzwiowych i innych, dopasowanych do okien.",
    image: "/img/moskitiera.jpg",
    imageAlt: "Moskitiera w ciemnej ramce zamontowana w oknie, w tle jesienna łąka",
    heroTitle: "Moskitiery w Krakowie",
    heroSubtitle: "Moskitiery na wymiar do okien, balkonów i tarasów. Mierzymy, doradzamy i montujemy.",
    metaTitle: "Moskitiery Kraków – ramkowe i drzwiowe na wymiar",
    metaDescription: "Moskitiery na wymiar w Krakowie: ramkowe do okien, drzwiowe na balkon i taras oraz inne rozwiązania. Pomiar, sprzedaż i montaż. Zapytaj o wycenę.",
    scopeTitle: "Rodzaje moskitier",
    scope: [
      {
        title: "Ramkowe",
        description: "Do okien, zwykle bez wiercenia."
      },
      {
        title: "Drzwiowe",
        description: "Na balkon i taras, zamykane magnesem."
      },
      {
        title: "Przesuwne",
        description: "Do szerokich przeszkleń."
      },
      {
        title: "Rolowane",
        description: "Siatka chowa się w kasecie."
      },
      {
        title: "Kolor ramki",
        description: "Dopasowany do okna."
      },
      {
        title: "Wymiana siatki",
        description: "Gdy ramka jest dobra, a siatka podarta."
      }
    ],
    sections: [
      {
        title: "Masz kota?",
        paragraphs: [
          "Powiedz nam o tym. Moskitiera, nawet z mocniejszą siatką, nie zabezpiecza zwierzęcia przed wypadnięciem. Na balkon potrzebna jest osobna siatka ochronna."
        ]
      }
    ],
    priceFactors: [
      "typ moskitiery",
      "wymiary i liczba sztuk",
      "kolor ramki",
      "rodzaj siatki",
      "sposób montażu"
    ],
    faq: [
      {
        question: "Czy montaż uszkodzi okno?",
        answer: "Ramkowe zakłada się zwykle bez wiercenia. Drzwiowe i przesuwne trzeba zazwyczaj przykręcić, o czym uprzedzimy."
      },
      {
        question: "Czy zostawić moskitierę na zimę?",
        answer: "Ramkową lepiej zdjąć, umyć i schować w suchym miejscu."
      }
    ],
    relatedSlugs: [
      "drzwi-balkonowe-krakow",
      "parapety-krakow",
      "serwis-okien-krakow"
    ]
  },
  {
    slug: "parapety-krakow",
    navLabel: "Parapety",
    onHomepage: true,
    tileTitle: "Parapety",
    tileDescription: "Parapety wewnętrzne i zewnętrzne. Pomiar, dobór, sprzedaż i montaż.",
    image: "/img/parapet.jpg",
    imageAlt: "Jasny parapet wewnętrzny z kubkiem, książkami i rośliną w doniczce",
    heroTitle: "Parapety w Krakowie: sprzedaż i montaż",
    heroSubtitle: "Mierzymy, dobieramy i montujemy parapety wewnętrzne i zewnętrzne, także przy okazji wymiany okien.",
    metaTitle: "Parapety Kraków – sprzedaż i montaż parapetów",
    metaDescription: "Parapety w Krakowie: pomiar, dobór materiału, sprzedaż i montaż parapetów wewnętrznych i zewnętrznych. Zapytaj RAF-BUD o bezpłatną wycenę.",
    scopeTitle: "Wewnątrz i na zewnątrz",
    scope: [
      {
        title: "PCV i MDF",
        description: "Lekkie i praktyczne, do wnętrz."
      },
      {
        title: "Kamień i konglomerat",
        description: "Odporne na wilgoć i zarysowania."
      },
      {
        title: "Blacha stalowa",
        description: "Na zewnątrz, w kolorze okien lub elewacji."
      },
      {
        title: "Aluminium",
        description: "Na zewnątrz, nie rdzewieje."
      },
      {
        title: "Pomiar",
        description: "Z uwzględnieniem ocieplenia i grzejnika."
      },
      {
        title: "Montaż",
        description: "Ze spadkiem i szczelnym stykiem z oknem."
      }
    ],
    sections: [
      {
        title: "Planujesz ocieplenie domu?",
        paragraphs: [
          "Zaplanuj też głębsze parapety zewnętrzne. Muszą wystawać poza nową elewację, żeby woda nie spływała po ścianie."
        ]
      }
    ],
    priceFactors: [
      "materiał i kolor",
      "długość i głębokość",
      "liczba parapetów",
      "demontaż starych parapetów",
      "naprawa podłoża lub ościeży"
    ],
    faq: [
      {
        question: "Czy parapet można wymienić bez wymiany okna?",
        answer: "Tak. Zwykle trzeba potem uzupełnić tynk wokół niego."
      },
      {
        question: "Parapet dudni podczas deszczu. Da się to poprawić?",
        answer: "Najczęściej tak, przez ponowne osadzenie z warstwą wyciszającą."
      }
    ],
    relatedSlugs: [
      "obrobka-okien-krakow",
      "montaz-okien-krakow",
      "moskitiery-krakow"
    ]
  },
  {
    slug: "drzwi-balkonowe-krakow",
    navLabel: "Drzwi balkonowe",
    onHomepage: true,
    tileTitle: "Drzwi balkonowe",
    tileDescription: "Sprzedaż, montaż, regulacja i naprawa drzwi balkonowych.",
    image: "/img/drzwi.jpg",
    imageAlt: "Otwarte antracytowe drzwi balkonowe z wyjściem na drewniany taras",
    heroTitle: "Drzwi balkonowe w Krakowie",
    heroSubtitle: "Sprzedajemy i montujemy drzwi balkonowe, a te, które opadły lub się zacinają, regulujemy i naprawiamy.",
    metaTitle: "Drzwi balkonowe Kraków – montaż i regulacja",
    metaDescription: "Drzwi balkonowe i tarasowe w Krakowie: dobór, montaż, regulacja opadających skrzydeł i naprawa. Skontaktuj się z RAF-BUD po bezpłatną wycenę.",
    scopeTitle: "Od nowych drzwi po naprawę",
    scope: [
      {
        title: "Dobór",
        description: "Jedno lub dwa skrzydła, także na taras."
      },
      {
        title: "Próg",
        description: "Standardowy albo niski i wygodny."
      },
      {
        title: "Montaż",
        description: "Stabilne podparcie i szczelny próg."
      },
      {
        title: "Regulacja",
        description: "Skrzydło przestaje zahaczać o próg."
      },
      {
        title: "Naprawa",
        description: "Zawiasy, klamki, uszczelki i okucia."
      },
      {
        title: "Moskitiera",
        description: "Lekkie skrzydło z siatką."
      }
    ],
    sections: [
      {
        title: "Drzwi zahaczają o próg?",
        paragraphs: [
          "Nie zwlekaj z regulacją. Ciężkie skrzydło z czasem opada, a odkładanie naprawy niszczy uszczelkę, próg i okucia."
        ]
      }
    ],
    priceFactors: [
      "wymiary i liczba skrzydeł",
      "rodzaj progu",
      "pakiet szybowy i kolor",
      "demontaż starych drzwi",
      "zakres naprawy, jeśli chodzi o serwis"
    ],
    faq: [
      {
        question: "Drzwi ciężko się zamykają. Czy trzeba je wymienić?",
        answer: "Zazwyczaj wystarczy regulacja i smarowanie."
      },
      {
        question: "Czy można zamienić okno na drzwi balkonowe?",
        answer: "Często tak, ale wycięcie muru może wymagać formalności i zgody zarządcy. Sprawdź to przed zamówieniem."
      }
    ],
    relatedSlugs: [
      "regulacja-okien-krakow",
      "moskitiery-krakow",
      "sprzedaz-okien-krakow"
    ]
  },
  {
    slug: "obrobka-okien-krakow",
    navLabel: "Obróbka okien",
    onHomepage: true,
    tileTitle: "Obróbka okien",
    tileDescription: "Estetyczne wykończenie okien po montażu, od środka i od zewnątrz.",
    image: "/img/elewacja.jpg",
    imageAlt: "Antracytowe okna z równo wykończonymi ościeżami w jasnej elewacji",
    heroTitle: "Obróbka okien w Krakowie",
    heroSubtitle: "Wykańczamy ściany wokół okien po montażu, od środka i od zewnątrz.",
    metaTitle: "Obróbka okien Kraków – wykończenie ościeży",
    metaDescription: "Obróbka okien po montażu w Krakowie: ościeża wewnętrzne i zewnętrzne, narożniki, uszczelnienie styku z ramą. Zapytaj o bezpłatną wycenę.",
    scopeTitle: "Co wykańczamy",
    scope: [
      {
        title: "Ościeża wewnętrzne",
        description: "Wyrównane i gotowe do malowania."
      },
      {
        title: "Ościeża zewnętrzne",
        description: "Uzupełnione ocieplenie i tynk."
      },
      {
        title: "Narożniki",
        description: "Proste i wzmocnione profilami."
      },
      {
        title: "Listwy przyokienne",
        description: "Ograniczają pęknięcia przy ramie."
      },
      {
        title: "Styk z parapetem",
        description: "Uszczelniony przed wodą."
      },
      {
        title: "Poprawki",
        description: "Dokańczamy po innych ekipach."
      }
    ],
    sections: [
      {
        title: "Nie zostawiaj odkrytej pianki",
        paragraphs: [
          "Słońce niszczy piankę montażową, która potem kruszy się i chłonie wodę. Od strony elewacji warto zakryć ją możliwie szybko."
        ]
      }
    ],
    priceFactors: [
      "liczba i głębokość ościeży",
      "stan ścian po demontażu",
      "obróbka wewnętrzna, zewnętrzna lub obie",
      "dostęp od zewnątrz, na przykład na piętrze"
    ],
    faq: [
      {
        question: "Czy obróbka jest wliczona w montaż?",
        answer: "Wyceniamy ją osobno, więc wiesz, za co płacisz."
      },
      {
        question: "Czy zrobicie samą obróbkę, bez wymiany okien?",
        answer: "Tak. Podaj liczbę okien i to, czy chodzi o środek, czy o zewnątrz."
      }
    ],
    relatedSlugs: [
      "montaz-okien-krakow",
      "parapety-krakow",
      "wymiana-okien-krakow"
    ]
  },
  {
    slug: "wymiana-okien-krakow",
    navLabel: "Wymiana okien",
    onHomepage: true,
    tileTitle: "Wymiana stolarki",
    tileDescription: "Kompleksowa wymiana starych okien na nowe.",
    image: "/img/stare.jpg",
    imageAlt: "Stare drewniane okno z łuszczącą się farbą, do wymiany",
    heroTitle: "Wymiana okien w Krakowie",
    heroSubtitle: "Wymieniamy stare okna na nowe od A do Z: pomiar, demontaż, montaż i wykończenie w jednym zleceniu.",
    metaTitle: "Wymiana okien Kraków – stare okna na nowe",
    metaDescription: "Wymiana starych okien na nowe w Krakowie: pomiar, demontaż, montaż, parapety i obróbka w jednym zleceniu. Sprawdź i zapytaj o bezpłatną wycenę.",
    scopeTitle: "Jeden zakres prac, bez łączenia ekip",
    scope: [
      {
        title: "Ocena okien",
        description: "Sprawdzamy, czy nie wystarczy serwis."
      },
      {
        title: "Pomiar",
        description: "Uwzględniamy stare parapety i ocieplenie."
      },
      {
        title: "Demontaż",
        description: "Usuwamy ramy i oczyszczamy otwór."
      },
      {
        title: "Montaż",
        description: "Osadzamy, uszczelniamy i regulujemy."
      },
      {
        title: "Parapety",
        description: "Wymiana wewnętrznych i zewnętrznych."
      },
      {
        title: "Wykończenie",
        description: "Uzupełniamy ściany wokół okna."
      }
    ],
    signs: {
      title: "Po czym poznać, że okna są do wymiany",
      items: [
        "rama jest spróchniała albo wypaczona",
        "między szybami zbiera się para",
        "wieje mimo regulacji i nowych uszczelek",
        "nie ma już części do okuć"
      ]
    },
    sections: [
      {
        title: "Mieszkasz w bloku lub kamienicy?",
        paragraphs: [
          "Przed zamówieniem zapytaj zarządcę o wymagany podział i kolor okien. W budynku zabytkowym może być potrzebne uzgodnienie z konserwatorem."
        ]
      }
    ],
    priceFactors: [
      "liczba i wymiary okien",
      "wybrane profile i szyby",
      "stan otworów po demontażu",
      "wymiana parapetów",
      "zakres obróbki ościeży"
    ],
    faq: [
      {
        question: "Czy podczas wymiany da się mieszkać w domu?",
        answer: "Zwykle tak. Prace można prowadzić pokój po pokoju."
      },
      {
        question: "Czy można wymienić tylko część okien?",
        answer: "Tak. Wiele osób zaczyna od najzimniejszych pokoi."
      }
    ],
    relatedSlugs: [
      "sprzedaz-okien-krakow",
      "montaz-okien-krakow",
      "obrobka-okien-krakow"
    ]
  },
  {
    slug: "regulacja-okien-krakow",
    navLabel: "Regulacja okien",
    onHomepage: false,
    tileTitle: "Regulacja okien",
    tileDescription: "Ustawienie skrzydeł, docisku i klamek, gdy okno trze, wieje lub opada.",
    image: "/img/uchylone.jpg",
    imageAlt: "Uchylone białe okno PCV z widokiem na zieleń",
    heroTitle: "Regulacja okien w Krakowie",
    heroSubtitle: "Ustawiamy okna i drzwi balkonowe, które trą, opadają lub przepuszczają chłód.",
    metaTitle: "Regulacja okien Kraków – okna i drzwi balkonowe",
    metaDescription: "Regulacja okien PCV i drzwi balkonowych w Krakowie. Ustawienie skrzydeł, docisku i klamek. Opisz problem i zapytaj RAF-BUD o bezpłatną wycenę.",
    scopeTitle: "Co ustawiamy",
    scope: [
      {
        title: "Położenie skrzydła",
        description: "Skrzydło przestaje trzeć o ramę."
      },
      {
        title: "Docisk",
        description: "Równy na całym obwodzie."
      },
      {
        title: "Uchylanie",
        description: "Pewna praca w każdej pozycji."
      },
      {
        title: "Klamki",
        description: "Dokręcenie lub wymiana."
      },
      {
        title: "Smarowanie",
        description: "Czyste i lekko chodzące okucia."
      },
      {
        title: "Kontrola uszczelek",
        description: "Sprawdzamy, czy nie trzeba ich wymienić."
      }
    ],
    sections: [
      {
        title: "Okno wisi na jednym zawiasie?",
        paragraphs: [
          "Podeprzyj skrzydło i nie zamykaj go na siłę. Jeśli możesz, dociśnij je do ramy i zabezpiecz, a potem zadzwoń do serwisu."
        ]
      }
    ],
    priceFactors: [
      "liczba skrzydeł do ustawienia",
      "stan okuć",
      "ewentualna wymiana uszczelek lub klamek"
    ],
    faq: [
      {
        question: "Jak często regulować okna?",
        answer: "Gdy skrzydło ociera, klamka chodzi ciężko albo czuć chłód przy ramie. Drzwi balkonowe wymagają tego zwykle częściej."
      },
      {
        question: "Czy mogę zrobić to samodzielnie?",
        answer: "Drobne korekty tak, ale skrzydło jest ciężkie i źle ustawione może wypaść. Duże okna i drzwi lepiej zlecić."
      }
    ],
    relatedSlugs: [
      "serwis-okien-krakow",
      "naprawa-okien-krakow",
      "drzwi-balkonowe-krakow"
    ]
  },
  {
    slug: "naprawa-okien-krakow",
    navLabel: "Naprawa okien",
    onHomepage: false,
    tileTitle: "Naprawa okien",
    tileDescription: "Zablokowane klamki, uszkodzone okucia, zawiasy i sparciałe uszczelki.",
    image: "/img/serwis2.jpg",
    imageAlt: "Śrubokręt na białym parapecie przy oknie w trakcie naprawy",
    heroTitle: "Naprawa okien w Krakowie",
    heroSubtitle: "Zablokowana klamka, urwany zawias, okno, które się nie zamyka? Wymieniamy uszkodzoną część zamiast całego okna, gdy tylko się da.",
    metaTitle: "Naprawa okien Kraków – okucia, klamki, zawiasy",
    metaDescription: "Naprawa okien w Krakowie: zablokowane klamki, uszkodzone okucia, zawiasy i sparciałe uszczelki. Opisz usterkę i zapytaj o wycenę.",
    scopeTitle: "Najczęstsze naprawy",
    scope: [
      {
        title: "Zablokowany mechanizm",
        description: "Otwieramy okno i wymieniamy zepsutą część."
      },
      {
        title: "Klamki",
        description: "Złamane, wyrobione i luźne."
      },
      {
        title: "Zawiasy",
        description: "Wygięte lub nietrzymające skrzydła."
      },
      {
        title: "Uszczelki",
        description: "Nowe na całym obwodzie."
      },
      {
        title: "Mechanizm uchylny",
        description: "Gdy okno się nie uchyla lub nie wraca."
      },
      {
        title: "Nieszczelności",
        description: "Uszczelnienie ramy przy murze."
      }
    ],
    sections: [
      {
        title: "Zanim przyjedzie serwis",
        paragraphs: [
          "Nie szarp klamki, bo siła zwykle łamie kolejną część. Jeśli skrzydło jest niestabilne, podeprzyj je i odsuń dzieci."
        ]
      }
    ],
    priceFactors: [
      "rodzaj uszkodzenia",
      "cena i dostępność części",
      "liczba okien do naprawy przy jednej wizycie"
    ],
    faq: [
      {
        question: "Czy naprawiacie okna, których nie montowaliście?",
        answer: "Tak. Najważniejsza jest dostępność części, dlatego podaj nazwę producenta z okuć, jeśli ją znajdziesz."
      },
      {
        question: "Czy da się wymienić samą szybę?",
        answer: "W większości okien PCV tak."
      }
    ],
    relatedSlugs: [
      "serwis-okien-krakow",
      "regulacja-okien-krakow",
      "wymiana-okien-krakow"
    ]
  }
];

export const getServiceBySlug = (slug: string) => services.find((s) => s.slug === slug);

export const getRelatedServices = (service: Service, max = 3) =>
  service.relatedSlugs.map(getServiceBySlug).filter((s): s is Service => Boolean(s)).slice(0, max);

// Lista „Rodzaj usługi” w formularzu.
export const serviceOptions = [...services.map((s) => s.navLabel), "Ciepły montaż okien", "Inne / nie wiem, proszę o poradę"];
