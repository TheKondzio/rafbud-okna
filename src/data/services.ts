import type { Service } from "@/types";

// Jedna usługa = jeden obiekt: kafel, podstrona /<slug>, pozycja w menu, stopce,
// formularzu i sitemap powstają automatycznie. Kolejność tutaj = kolejność na stronie.
// onHomepage: false = usługa jest w menu i w /uslugi, ale bez kafla na stronie głównej.
export const services: Service[] = [
  {
    slug: "okna-krakow",
    navLabel: "Sprzedaż okien",
    onHomepage: true,
    tileTitle: "Sprzedaż okien",
    tileDescription: "Okna PCV do domu i mieszkania: białe, antracytowe i drewnopodobne, z pomiarem i doradztwem.",
    image: "/img/okna-przeszklenie-w-domu.jpg",
    imageAlt: "Dobudówka domu z dużym przeszkleniem w ciemnych ramach",
    heroTitle: "Sprzedaż okien PCV w Krakowie",
    heroSubtitle: "Dobieramy okna PCV do budynku i do Twoich potrzeb. Mierzymy, doradzamy i przygotowujemy bezpłatną wycenę.",
    metaTitle: "Okna PCV Kraków – sprzedaż okien z montażem",
    metaDescription: "Okna PCV w Krakowie: dobór szyb, koloru i sposobu otwierania, pomiar, sprzedaż i montaż. Zapytaj RAF-BUD o bezpłatną wycenę okien do domu lub mieszkania.",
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
        title: "Na co patrzeć, porównując okna PCV",
        paragraphs: [
          "Najważniejszą liczbą w ofercie jest współczynnik przenikania ciepła Uw, liczony dla całego okna. Im niższy, tym mniej ciepła ucieka. Uważaj na oferty, w których podano tylko Ug, bo ten opisuje samą szybę i zawsze wygląda lepiej.",
          "Przy ruchliwej ulicy ważniejsza od ciepła bywa izolacyjność akustyczna. Poprawiają ją szyby o różnej grubości w jednym pakiecie, a nie sama liczba szyb. Powiedz nam, skąd dochodzi hałas, a dobierzemy pakiet do konkretnego pokoju.",
          "Przy dużych przeszkleniach od południa i zachodu warto z kolei pomyśleć o ochronie przed przegrzewaniem, zanim okna trafią do produkcji."
        ]
      },
      {
        title: "Okna do domu i do mieszkania to dwa różne zadania",
        paragraphs: [
          "W nowym domu liczy się głównie projekt: duże szyby, cienkie podziały i położenie okna w warstwie ocieplenia. W krakowskim bloku lub kamienicy ograniczeniem bywa zarządca. Spółdzielnia lub wspólnota może wymagać określonego podziału i koloru od strony elewacji, a w budynkach objętych ochroną potrzebna bywa zgoda konserwatora. Warto to sprawdzić przed zamówieniem."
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
        question: "Jakie okna można u Was zamówić?",
        answer: "Okna PCV rozwierno-uchylne, uchylne i stałe, drzwi balkonowe oraz większe przeszklenia tarasowe. Białe, antracytowe i w okleinach drewnopodobnych."
      },
      {
        question: "Czy mogę kupić same okna, bez montażu?",
        answer: "Tak, napisz o tym w zapytaniu. Przygotujemy wycenę samych okien albo okien z montażem, żeby łatwo było porównać oba warianty."
      },
      {
        question: "Czy wystarczy, że podam wymiary?",
        answer: "Do wstępnej wyceny tak. Zamówienie opieramy na dokładnym pomiarze, bo otwory w murze rzadko są idealnie proste."
      },
      {
        question: "Dwie szyby czy trzy?",
        answer: "W pomieszczeniach ogrzewanych standardem są dziś pakiety trzyszybowe. Dwie szyby mają sens głównie w garażach i pomieszczeniach gospodarczych."
      }
    ],
    relatedSlugs: [
      "montaz-okien-krakow",
      "okna-aluminiowe-krakow",
      "drzwi-balkonowe-krakow"
    ],
    benefits: [
      "Dostajesz ofertę opartą na pomiarze, a nie na zgadywaniu wymiarów.",
      "Dopłacasz tylko za to, co ma sens: szyby i okucia dobieramy osobno do każdego pokoju.",
      "Możesz od razu zamówić montaż, parapety i moskitiery, bez szukania kolejnych firm."
    ],
    areaNote: "Okna mierzymy i dostarczamy w Krakowie oraz okolicy: do domów, mieszkań w blokach i kamienic."
  },
  {
    slug: "okna-aluminiowe-krakow",
    navLabel: "Okna aluminiowe",
    onHomepage: false,
    tileTitle: "Okna aluminiowe",
    tileDescription: "Duże przeszklenia, okna i drzwi tarasowe w smukłych ramach z aluminium.",
    image: "/img/duze-przeszklenie-parteru.jpg",
    imageAlt: "Parter domu z przeszkleniem na całą ścianę w ciemnych, smukłych ramach",
    heroTitle: "Okna aluminiowe w Krakowie",
    heroSubtitle: "Duże szyby, smukłe ramy i dużo światła. Mierzymy, doradzamy i montujemy okna oraz przeszklenia aluminiowe.",
    metaTitle: "Okna aluminiowe Kraków – przeszklenia z montażem",
    metaDescription: "Okna aluminiowe w Krakowie: duże przeszklenia, drzwi tarasowe i narożniki w smukłych ramach. Pomiar, sprzedaż i montaż. Zapytaj o bezpłatną wycenę.",
    scopeTitle: "Co możesz zamówić",
    scope: [
      {
        title: "Duże przeszklenia",
        description: "Szyby na całą wysokość pomieszczenia."
      },
      {
        title: "Okna narożne",
        description: "Widok z dwóch stron i więcej światła."
      },
      {
        title: "Drzwi tarasowe",
        description: "Przesuwne lub otwierane na zewnątrz i do środka."
      },
      {
        title: "Okna otwierane",
        description: "Rozwierne i rozwierno-uchylne."
      },
      {
        title: "Okna stałe",
        description: "Same szyby w ramie, tam gdzie nie trzeba otwierać."
      },
      {
        title: "Pomiar i montaż",
        description: "Sprawdzamy otwór i zamawiamy na wymiar."
      }
    ],
    sections: [
      {
        title: "Aluminium czy PCV?",
        paragraphs: [
          "Aluminium jest sztywniejsze, więc rama może być węższa, a szyba większa. Dlatego wybiera się je do wysokich przeszkleń, narożników i szerokich drzwi tarasowych. PCV jest zwykle tańsze i dobrze sprawdza się w oknach o typowych wymiarach.",
          "Nie trzeba wybierać jednego materiału do całego domu. Często rozsądnie jest dać aluminium od strony tarasu, a PCV w sypialniach i łazience."
        ]
      },
      {
        title: "Czy przez aluminiowe okna ucieka ciepło?",
        paragraphs: [
          "Samo aluminium łatwo przewodzi ciepło. Dlatego w oknach do domu profil jest przedzielony przekładką termiczną, która oddziela stronę zewnętrzną od wewnętrznej. Profile bez przekładki nadają się tylko do pomieszczeń nieogrzewanych.",
          "Porównując oferty, patrz na współczynnik Uw całego okna, a nie samej szyby. Przy dużych przeszkleniach od południa zapytaj też o szyby chroniące przed słońcem."
        ]
      },
      {
        title: "Duża szyba wymaga planu",
        paragraphs: [
          "Wielkie tafle są ciężkie. Przed zamówieniem sprawdzamy, jak wnieść szybę, czy jest dojazd i na czym oprze się rama. Najlepiej porozmawiać o tym jeszcze na etapie projektu lub stanu surowego, bo wtedy łatwo poprawić otwór i poziom progu."
        ]
      }
    ],
    priceFactors: [
      "wymiary i ciężar szyb",
      "sposób otwierania, zwłaszcza drzwi przesuwne",
      "kolor profili",
      "rodzaj szyb",
      "dostęp do miejsca montażu"
    ],
    faq: [
      {
        question: "Czy okna aluminiowe są droższe od PCV?",
        answer: "Zwykle tak, zwłaszcza przy dużych szybach i drzwiach przesuwnych. Możemy przygotować wycenę obu wariantów, żeby łatwo było porównać."
      },
      {
        question: "Czy aluminium nadaje się do domu mieszkalnego?",
        answer: "Tak, jeśli profile mają przekładkę termiczną, a okno jest szczelnie zamontowane."
      },
      {
        question: "Czy można połączyć okna aluminiowe i PCV w jednym domu?",
        answer: "Tak. Trzeba tylko dobrać kolor i podział, żeby okna wyglądały spójnie na elewacji."
      },
      {
        question: "Kiedy najlepiej zgłosić się po duże przeszklenie?",
        answer: "Jak najwcześniej, najlepiej przy projekcie lub w stanie surowym. Wtedy można jeszcze dopasować otwór, nadproże i próg."
      }
    ],
    relatedSlugs: [
      "okna-krakow",
      "drzwi-balkonowe-krakow",
      "montaz-okien-krakow"
    ],
    benefits: [
      "Więcej światła, bo ramy zajmują mniej miejsca.",
      "Można zrobić większe szyby niż w typowym oknie PCV.",
      "Sztywne profile dobrze znoszą duże skrzydła drzwi tarasowych."
    ],
    areaNote: "Okna i przeszklenia aluminiowe mierzymy i montujemy w Krakowie i okolicy, głównie w domach nowych, rozbudowywanych i remontowanych."
  },
  {
    slug: "montaz-okien-krakow",
    navLabel: "Montaż okien",
    onHomepage: true,
    tileTitle: "Montaż okien",
    tileDescription: "Demontaż starych okien, osadzenie nowych, uszczelnienie i regulacja. Także ciepły montaż.",
    image: "/img/montaz-okien-w-nowym-domu.jpg",
    imageAlt: "Trzy wąskie okna zamontowane w ścianie nowego domu, uszczelnione taśmą",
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
        title: "Ciepły montaż okien, czyli trzy warstwy zamiast jednej",
        paragraphs: [
          "W zwykłym montażu szczelinę między ramą a murem wypełnia sama pianka. Pianka dobrze izoluje, ale nie lubi wilgoci ani słońca. Z czasem może nasiąkać i tracić swoje właściwości.",
          "Ciepły montaż dokłada do niej dwie taśmy. Od środka paroszczelną, która nie wpuszcza wilgoci z pokoju do złącza. Od zewnątrz paroprzepuszczalną, która zatrzymuje deszcz i wiatr, ale pozwala złączu wyschnąć. Zasada jest prosta: od środka szczelniej niż od zewnątrz.",
          "Taki montaż szczególnie warto rozważyć w nowych i ocieplanych domach oraz tam, gdzie okna są duże lub mocno wystawione na wiatr i deszcz."
        ]
      },
      {
        title: "Jak przygotować mieszkanie do montażu",
        paragraphs: [
          "Odsuń meble od okien i zostaw wolne przejście. Zdejmij firany, karnisze i rzeczy z parapetów, a podłogę i sprzęt w pobliżu przykryj folią. Jeżeli mieszkasz w bloku, sprawdź zasady korzystania z windy i miejsce, w którym można postawić samochód."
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
        question: "Jak długo trwa montaż okien?",
        answer: "Zależy od liczby i wielkości okien, demontażu starych oraz zakresu obróbki. Orientacyjny czas podajemy razem z wyceną, gdy znamy zakres prac."
      },
      {
        question: "Czy montujecie okna zimą?",
        answer: "Montaż zimą jest możliwy, o ile temperatura mieści się w zakresie podanym przez producenta pianki i taśm. Przy dużym mrozie bezpieczniej przełożyć termin."
      },
      {
        question: "Czy zamontujecie okna kupione gdzie indziej?",
        answer: "Napisz do nas, podając wymiary i rodzaj okien. Najpierw musimy sprawdzić, czy pasują do otworów."
      },
      {
        question: "Kiedy najlepiej montować okna na budowie?",
        answer: "Zwykle po wykonaniu dachu i ścian działowych, a przed tynkami wewnętrznymi. Świeżo zamontowane okna trzeba wtedy zabezpieczyć folią, a budynek regularnie wietrzyć."
      }
    ],
    relatedSlugs: [
      "wymiana-okien-krakow",
      "okna-krakow",
      "montaz-parapetow-krakow"
    ],
    benefits: [
      "Okna są ustawione w poziomie i w pionie, więc skrzydła same się nie otwierają ani nie opadają.",
      "Szczelne złącze z murem ogranicza przewiewy i zimne miejsca wokół ramy.",
      "Przy odbiorze sprawdzasz z nami każde skrzydło, zanim skończymy pracę."
    ],
    areaNote: "Montujemy okna w Krakowie i okolicy: w nowych domach, blokach i starszych budynkach po demontażu starej stolarki."
  },
  {
    slug: "wymiana-okien-krakow",
    navLabel: "Wymiana okien",
    onHomepage: true,
    tileTitle: "Wymiana stolarki",
    tileDescription: "Kompleksowa wymiana starych okien na nowe.",
    image: "/img/wymiana-okien-w-starym-domu.jpg",
    imageAlt: "Nowe okna z ciemnymi ramami w remontowanym starym domu",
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
        title: "Wymiana okien w bloku i w kamienicy",
        paragraphs: [
          "Zanim zamówisz okna, zapytaj zarządcę budynku o wymagany podział, kolor i ewentualne dopłaty do wymiany. W krakowskich kamienicach, zwłaszcza w strefach objętych ochroną, wygląd okien od ulicy może wymagać uzgodnienia z konserwatorem zabytków.",
          "W starszych murach otwory często są nierówne, a pod tynkiem kryje się węgarek, czyli występ muru zasłaniający ramę od zewnątrz. Dlatego przy kamienicach pomiar jest ważniejszy niż gdziekolwiek indziej."
        ]
      },
      {
        title: "Nowe, szczelne okna a wentylacja",
        paragraphs: [
          "Stare okna wietrzyły mieszkanie przez nieszczelności. Nowe tego nie robią, więc jeżeli dom ma wentylację grawitacyjną, trzeba zapewnić dopływ powietrza, na przykład przez nawiewniki. To najprostszy sposób, żeby uniknąć zaparowanych szyb i wilgoci w narożnikach."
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
        question: "Czy zabieracie stare okna?",
        answer: "Zapytaj o to przy wycenie. Wywóz i utylizację ustalamy jako część zakresu prac, żeby było jasne, co jest w cenie."
      },
      {
        question: "Czy podczas wymiany da się mieszkać w domu?",
        answer: "Zwykle tak. Prace można prowadzić pokój po pokoju. W pomieszczeniu, w którym akurat wymieniamy okno, trzeba liczyć się z kurzem i chłodem."
      },
      {
        question: "Czy trzeba robić remont po wymianie okien?",
        answer: "Uszkodzenia ograniczają się zazwyczaj do ościeży wokół okna. Ich obróbkę możesz zlecić razem z wymianą."
      },
      {
        question: "Czy można wymienić tylko część okien?",
        answer: "Tak. Wiele osób zaczyna od pokoi najzimniejszych albo wychodzących na ruchliwą ulicę."
      }
    ],
    relatedSlugs: [
      "okna-krakow",
      "montaz-okien-krakow",
      "obrobka-okien-krakow"
    ],
    benefits: [
      "Mniej przeciągów i hałasu z ulicy niż przy starych, nieszczelnych oknach.",
      "Jedna firma mierzy, demontuje, montuje i wykańcza, więc nikt nie zrzuca winy na poprzednią ekipę.",
      "Prace można podzielić na etapy i zacząć od pokoi, w których jest najgorzej."
    ],
    areaNote: "Stare okna wymieniamy w Krakowie, od kamienic po bloki z wielkiej płyty, oraz w domach w okolicznych miejscowościach."
  },
  {
    slug: "serwis-okien-krakow",
    navLabel: "Serwis okien",
    onHomepage: true,
    tileTitle: "Serwis okien",
    tileDescription: "Regulacja, naprawa okuć, wymiana uszczelek i uszczelnianie, gdy okno wieje lub się zacina.",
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
        title: "Prosty test szczelności, który zrobisz w domu",
        paragraphs: [
          "Włóż kartkę papieru między skrzydło a ramę i zamknij okno. Jeśli kartkę da się wyciągnąć bez oporu, docisk w tym miejscu jest za słaby. Powtórz próbę w kilku punktach, także przy zawiasach. Wynik pomoże nam ocenić, czy wystarczy regulacja, czy trzeba wymienić uszczelki."
        ]
      },
      {
        title: "Jak przedłużyć życie okien",
        paragraphs: [
          "Raz lub dwa razy w roku przetrzyj uszczelki i posmaruj ruchome części okuć preparatem zalecanym przez producenta okien. Sprawdź też otwory odwadniające w dolnej części ramy. Gdy się zatkają, woda po deszczu stoi w profilu i może przelewać się do środka."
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
        question: "Czy można zamówić sam serwis okien?",
        answer: "Tak. Serwis to osobna usługa i nie musisz niczego u nas kupować ani wymieniać."
      },
      {
        question: "Czy opłaca się naprawiać stare okna PCV?",
        answer: "Jeżeli profile są proste, a szyby szczelne, zwykle tak. Regulacja i nowe uszczelki kosztują ułamek tego, co wymiana."
      },
      {
        question: "Czy zdjęcia pomogą w wycenie?",
        answer: "Bardzo. Pokaż całe okno, klamkę oraz okucia na krawędzi otwartego skrzydła. Często widać tam oznaczenie producenta, które ułatwia dobór części."
      },
      {
        question: "Para zbiera się między szybami. Czy to się naprawia?",
        answer: "To znak, że pakiet szybowy stracił szczelność. Regulacja nie pomoże, ale zwykle można wymienić samą szybę, bez wymiany całego okna."
      }
    ],
    relatedSlugs: [
      "regulacja-okien-krakow",
      "wymiana-uszczelek-okien-krakow",
      "naprawa-okien-krakow"
    ],
    benefits: [
      "Zwykle płacisz za regulację i części, a nie za całe nowe okna.",
      "Okno domyka się lekko i przestaje przepuszczać chłód.",
      "Dostajesz szczerą odpowiedź, jeśli naprawa nie ma już sensu."
    ],
    areaNote: "Serwisujemy okna w Krakowie i okolicy, także te, które montowała inna firma."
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
        title: "Docisk zimowy i letni: co warto wiedzieć",
        paragraphs: [
          "Wiele okien ma na krawędzi skrzydła rolki, których położenie zmienia siłę docisku. Mocniejszy docisk zimą ogranicza przewiewy, słabszy latem oszczędza uszczelki.",
          "Nie w każdym oknie jest to jednak potrzebne, a stale zbyt mocny docisk trwale spłaszcza uszczelkę. Jeżeli okno zamyka się lekko i nie wieje, lepiej go nie ruszać."
        ]
      },
      {
        title: "Kiedy regulacja nie pomoże",
        paragraphs: [
          "Regulacja nie naprawi sparciałych uszczelek, pękniętego zawiasu ani nieszczelności między ramą a murem. Jeśli podczas oględzin okaże się, że przyczyna leży gdzie indziej, powiemy to wprost i zaproponujemy właściwą naprawę."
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
        question: "Czy okna, które ciężko się zamykają, trzeba wymieniać?",
        answer: "Zwykle nie. Najczęściej wystarczy ustawienie skrzydła i smarowanie okuć. Jeśli przyczyną jest zużyta część, można ją wymienić."
      },
      {
        question: "Jak często regulować okna?",
        answer: "Nie ma sztywnego terminu. Sygnałem jest ocieranie skrzydła, ciężko chodząca klamka albo chłód przy ramie. Drzwi balkonowe wymagają tego zwykle częściej niż małe okna."
      },
      {
        question: "Czy mogę wyregulować okno samodzielnie?",
        answer: "Drobne korekty bywają proste, ale skrzydło jest ciężkie, a źle ustawiony zawias może spowodować jego wypadnięcie. Przy dużych oknach i drzwiach lepiej zlecić to serwisowi."
      },
      {
        question: "Okno wisi na jednym zawiasie. Co robić?",
        answer: "Podeprzyj skrzydło, nie puszczaj go i nie próbuj zamykać na siłę. Jeżeli to możliwe, dociśnij je do ramy i zabezpiecz, a potem skontaktuj się z serwisem."
      }
    ],
    relatedSlugs: [
      "wymiana-uszczelek-okien-krakow",
      "serwis-okien-krakow",
      "drzwi-balkonowe-krakow"
    ],
    benefits: [
      "Klamka chodzi lekko, a skrzydło nie ociera o ramę.",
      "Równy docisk ogranicza przeciągi i gwizdanie przy wietrze.",
      "Wcześnie zrobiona regulacja oszczędza okucia i uszczelki."
    ],
    areaNote: "Regulujemy okna i drzwi balkonowe w mieszkaniach, domach i biurach w Krakowie i okolicy."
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
        title: "Co zrobić, zanim przyjedzie serwis",
        paragraphs: [
          "Nie szarp klamki. Gdy mechanizm jest zablokowany, użycie siły zwykle łamie kolejną część. Jeżeli skrzydło jest niestabilne, odsuń dzieci i zwierzęta, a okno zostaw zamknięte lub podparte.",
          "Zrób trzy zdjęcia: całego okna, klamki oraz metalowych okuć na krawędzi skrzydła, o ile da się je bezpiecznie otworzyć. Dołącz je do formularza. Dzięki temu łatwiej będzie dobrać części."
        ]
      },
      {
        title: "Naprawa czy wymiana?",
        paragraphs: [
          "Naprawa ma sens, gdy profile są proste, a uszkodzony jest mechanizm, klamka, uszczelka lub szyba. Wymianę warto rozważyć, gdy rama jest wypaczona albo spróchniała lub gdy części do starego systemu okuć nie są już produkowane."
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
        question: "Czy naprawiacie okna, które ciężko się zamykają?",
        answer: "Tak. Sprawdzamy, czy winna jest regulacja, brak smarowania, uszczelka czy uszkodzone okucie, i naprawiamy właściwą przyczynę."
      },
      {
        question: "Czy naprawiacie okna, których nie montowaliście?",
        answer: "Tak, serwis nie zależy od tego, kto montował okna. Kluczowa jest dostępność części, dlatego prosimy o zdjęcia okuć."
      },
      {
        question: "Skąd mam wiedzieć, jakie mam okucia?",
        answer: "Otwórz okno i spójrz na metalową listwę na krawędzi skrzydła. Zwykle jest na niej wybite logo lub nazwa producenta."
      },
      {
        question: "Czy da się wymienić samą szybę?",
        answer: "W większości okien PCV tak. Pakiet szybowy zamawia się na wymiar i mocuje listwami przyszybowymi."
      }
    ],
    relatedSlugs: [
      "regulacja-okien-krakow",
      "wymiana-uszczelek-okien-krakow",
      "wymiana-okien-krakow"
    ],
    benefits: [
      "Wymieniasz uszkodzoną część, a nie całe okno.",
      "Okno znów bezpiecznie się zamyka i trzyma na zawiasach.",
      "Wiesz przed naprawą, co się zepsuło i czego wymaga."
    ],
    areaNote: "Naprawiamy okna w Krakowie i okolicy: w domach, mieszkaniach, biurach i lokalach."
  },
  {
    onHomepage: false,
    slug: "wymiana-uszczelek-okien-krakow",
    navLabel: "Wymiana uszczelek",
    tileTitle: "Wymiana uszczelek",
    tileDescription: "Nowe uszczelki dopasowane do profilu, gdy okno wieje, gwiżdże lub przecieka.",
    image: "/img/krawedz-skrzydla.jpg",
    imageAlt: "Krawędź otwartego skrzydła białego okna PCV z okuciem i klamką",
    heroTitle: "Wymiana uszczelek w oknach w Krakowie",
    heroSubtitle: "Wieje od okna, choć jest zamknięte? Zdejmujemy stare, twarde uszczelki i zakładamy nowe, dopasowane do Twojego profilu.",
    metaTitle: "Wymiana uszczelek w oknach Kraków – PCV i drewno",
    metaDescription: "Wymiana uszczelek w oknach w Krakowie: dobór do profilu, demontaż starych, montaż nowych i regulacja docisku. Zapytaj RAF-BUD o bezpłatną wycenę.",
    scopeTitle: "Co obejmuje wymiana",
    scope: [
      {
        title: "Ocena uszczelek",
        description: "Sprawdzamy, czy guma jest jeszcze sprężysta i gdzie wieje."
      },
      {
        title: "Dobór profilu",
        description: "Uszczelka musi pasować kształtem do rowka w ramie i skrzydle."
      },
      {
        title: "Demontaż starych",
        description: "Usuwamy sparciałą gumę i czyścimy rowek."
      },
      {
        title: "Montaż nowych",
        description: "Zakładamy uszczelkę bez naciągania, dokładnie w narożnikach."
      },
      {
        title: "Regulacja docisku",
        description: "Ustawiamy skrzydło pod nową uszczelkę."
      },
      {
        title: "Kontrola",
        description: "Sprawdzamy szczelność na całym obwodzie."
      }
    ],
    signs: {
      title: "Po czym poznać zużytą uszczelkę",
      items: [
        "guma jest twarda, błyszcząca albo popękana",
        "uszczelka skurczyła się i w narożnikach widać przerwy",
        "czuć chłód lub słychać gwizd przy zamkniętym oknie",
        "po ulewie woda pojawia się na dolnej części ramy"
      ]
    },
    sections: [
      {
        title: "Wymiana uszczelki czy tylko regulacja?",
        paragraphs: [
          "Zacznij od dotyku. Dobra uszczelka po naciśnięciu wraca do kształtu. Jeżeli jest miękka, a mimo to wieje, winny bywa słaby docisk i pomaga regulacja. Jeżeli została spłaszczona lub stwardniała, mocniejszy docisk tylko przyspieszy jej zużycie.",
          "Dlatego oba zabiegi robi się zwykle razem: najpierw nowa uszczelka, potem ustawienie skrzydła."
        ]
      },
      {
        title: "Dlaczego uszczelka z marketu często nie działa",
        paragraphs: [
          "Uszczelki samoprzylepne przydają się doraźnie, ale zajmują miejsce, którego w oknie PCV nie przewidziano. Skrzydło zaczyna stawiać opór, a okucia pracują pod większym obciążeniem. W oknach z rowkiem stosuje się uszczelki wciskane, o kształcie zgodnym z systemem profili.",
          "Kształtów jest wiele. Najłatwiej dobrać właściwy na podstawie próbki starej uszczelki lub wyraźnego zdjęcia jej przekroju."
        ]
      },
      {
        title: "Jak dbać o nowe uszczelki",
        paragraphs: [
          "Raz lub dwa razy w roku przetrzyj je wilgotną ściereczką i zabezpiecz preparatem do uszczelek zalecanym przez producenta okien. Nie maluj ich i nie używaj rozpuszczalników. Przed malowaniem ram lub tynkowaniem zabezpiecz uszczelki taśmą."
        ]
      }
    ],
    benefits: [
      "Mniej chłodu i przeciągów bez wymiany całego okna.",
      "Ciszej w pokoju, bo dźwięk przechodzi tymi samymi szparami co powietrze.",
      "Okno domyka się równo, a okucia pracują lżej."
    ],
    areaNote: "Uszczelki wymieniamy w Krakowie i okolicy, w mieszkaniach, domach i biurach. Przy większej liczbie okien wystarczy zwykle jedna uzgodniona wizyta po pomiarze i dobraniu profilu.",
    priceFactors: [
      "liczba okien i ich obwód",
      "rodzaj uszczelki",
      "jedna uszczelka czy komplet na ramie i skrzydle",
      "potrzebna regulacja lub naprawa okuć"
    ],
    faq: [
      {
        question: "Czy wymieniacie uszczelki w starych oknach?",
        answer: "Tak, jeśli da się dobrać uszczelkę do profilu, a rama i skrzydło są proste. Do części starszych systemów stosuje się zamienniki."
      },
      {
        question: "Czy uszczelki wymienia się też w oknach drewnianych?",
        answer: "W wielu tak. Jeśli okno nie ma rowka na uszczelkę, czasem można go wyfrezować. To wymaga oceny na miejscu."
      },
      {
        question: "Co ile lat wymieniać uszczelki?",
        answer: "Nie ma stałego terminu. Zależy od słońca, temperatury i pielęgnacji. O wymianie decyduje stan gumy, a nie jej wiek."
      },
      {
        question: "Czy nowe uszczelki zlikwidują parę na szybach?",
        answer: "Niekoniecznie. Szczelniejsze okno ogranicza dopływ powietrza, więc przy słabej wentylacji pary może być nawet więcej. Warto wtedy sprawdzić nawiewniki i kratki wentylacyjne."
      }
    ],
    relatedSlugs: [
      "regulacja-okien-krakow",
      "serwis-okien-krakow",
      "naprawa-okien-krakow"
    ]
  },
  {
    slug: "moskitiery-krakow",
    navLabel: "Moskitiery",
    onHomepage: true,
    tileTitle: "Moskitiery",
    tileDescription: "Sprzedaż i montaż moskitier ramkowych, drzwiowych i innych, dopasowanych do okien.",
    image: "/img/moskitiera-przesuwna-na-taras.jpg",
    imageAlt: "Moskitiera przesuwna w drzwiach na taras",
    heroTitle: "Moskitiery w Krakowie",
    heroSubtitle: "Moskitiery na wymiar do okien, balkonów i tarasów. Mierzymy, doradzamy i montujemy.",
    metaTitle: "Moskitiery Kraków – ramkowe, drzwiowe, przesuwne",
    metaDescription: "Moskitiery na wymiar w Krakowie: ramkowe do okien, drzwiowe na balkon, przesuwne i rolowane. Sprawdź, którą wybrać, i zapytaj o bezpłatną wycenę.",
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
        title: "Jaką moskitierę wybrać",
        paragraphs: [
          "Do okna, które otwierasz głównie na noc, najlepiej sprawdza się moskitiera ramkowa. Na balkon, z którego często korzystasz, lepsza będzie drzwiowa, bo nie trzeba jej za każdym razem zdejmować.",
          "Masz kota? Powiedz nam o tym. Zwykła siatka nie jest zabezpieczeniem przed wypadnięciem, a pazury szybko ją niszczą. Dostępne są siatki mocniejsze, ale i one nie zastępują osobnej siatki ochronnej na balkonie."
        ]
      },
      {
        title: "Dlaczego pomiar ma znaczenie",
        paragraphs: [
          "Moskitiera musi zmieścić się między ramą okna a parapetem lub roletą i dokładnie przylegać na całym obwodzie. Różnica kilku milimetrów wystarczy, żeby została szpara albo żeby ramki nie dało się założyć. Znaczenie ma też głębokość ramy i położenie uszczelki."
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
        question: "Czy moskitiera pasuje do każdego okna?",
        answer: "Do większości okien można dobrać odpowiedni typ. Znaczenie mają głębokość ramy, roleta zewnętrzna i miejsce na zaczepy, dlatego potrzebny jest pomiar."
      },
      {
        question: "Czy montaż moskitiery uszkodzi okno?",
        answer: "Moskitiery ramkowe zakłada się zwykle na zaczepach, bez wiercenia. Drzwiowe i przesuwne wymagają zazwyczaj przykręcenia zawiasów lub prowadnic. Uprzedzimy o tym przed montażem."
      },
      {
        question: "Czy moskitierę można zostawić na zimę?",
        answer: "Ramkową lepiej zdjąć, umyć i przechować w suchym miejscu. Mróz i silny wiatr skracają życie siatki."
      },
      {
        question: "Kiedy najlepiej zamówić moskitiery?",
        answer: "Najlepiej przed sezonem, wczesną wiosną. Latem zainteresowanie jest największe."
      }
    ],
    relatedSlugs: [
      "montaz-moskitier-krakow",
      "drzwi-balkonowe-krakow",
      "okna-krakow"
    ],
    benefits: [
      "Śpisz przy otwartym oknie bez komarów i much.",
      "Ramka w kolorze okna prawie nie rzuca się w oczy.",
      "Typ dobrany do sposobu używania: inny do sypialni, inny na taras."
    ],
    areaNote: "Moskitiery mierzymy i dostarczamy w Krakowie i okolicy, do okien, balkonów i tarasów."
  },
  {
    onHomepage: false,
    slug: "montaz-moskitier-krakow",
    navLabel: "Montaż moskitier",
    tileTitle: "Montaż moskitier",
    tileDescription: "Pomiar i montaż moskitier w oknach i drzwiach balkonowych, także wymiana siatki.",
    image: "/img/moskitiera-w-drzwiach.jpg",
    imageAlt: "Moskitiera zamontowana w wąskich drzwiach obok przeszklenia",
    heroTitle: "Montaż moskitier w Krakowie",
    heroSubtitle: "Mierzymy okna, dobieramy mocowanie i montujemy moskitiery tak, żeby nie było szpar. Zajmujemy się też wymianą podartej siatki.",
    metaTitle: "Montaż moskitier Kraków – okna i drzwi balkonowe",
    metaDescription: "Montaż moskitier w Krakowie: pomiar, mocowanie bez wiercenia tam, gdzie to możliwe, moskitiery drzwiowe i wymiana siatki. Bezpłatna wycena.",
    scopeTitle: "Jak wygląda montaż",
    scope: [
      {
        title: "Pomiar",
        description: "Sprawdzamy szerokość, wysokość, głębokość ramy i uszczelkę."
      },
      {
        title: "Wybór mocowania",
        description: "Zaczepy, zawiasy albo prowadnice, zależnie od okna."
      },
      {
        title: "Dopasowanie",
        description: "Ramka przylega na całym obwodzie, bez szpar."
      },
      {
        title: "Montaż",
        description: "Zakładamy moskitierę i sprawdzamy, czy okno się domyka."
      },
      {
        title: "Moskitiery drzwiowe",
        description: "Ustawiamy zawiasy i magnes, żeby skrzydło samo dolegało."
      },
      {
        title: "Wymiana siatki",
        description: "Zakładamy nową siatkę, gdy ramka jest prosta."
      }
    ],
    sections: [
      {
        title: "Kiedy można obejść się bez wiercenia",
        paragraphs: [
          "Moskitiery ramkowe wiesza się najczęściej na obrotowych zaczepach, które obejmują ramę okna. Nie trzeba wtedy wiercić, a na zimę ramkę zdejmuje się w kilka chwil. Warunkiem jest odpowiednia głębokość ramy i dostęp od strony pokoju.",
          "Przy drzwiach balkonowych skrzydło z siatką musi mieć stałe zawiasy, więc kilka wkrętów jest zwykle koniecznych. Miejsca mocowania pokazujemy przed montażem."
        ]
      },
      {
        title: "Najczęstsze błędy przy samodzielnym montażu",
        paragraphs: [
          "Pomiar szyby zamiast ramy, pominięcie uszczelki i nieuwzględnienie rolety zewnętrznej. Efekt to ramka, której nie da się założyć, albo szpara w narożniku, przez którą wchodzą owady.",
          "Drugi częsty problem to zbyt mocno napięta siatka. Wygina ona ramkę do środka i moskitiera przestaje przylegać."
        ]
      },
      {
        title: "Okno na piętrze? Najpierw bezpieczeństwo",
        paragraphs: [
          "Ramkę zakłada się od strony pokoju, wychylając się przez otwarte okno. Na wyższych piętrach to ryzykowne. Jeśli nie czujesz się pewnie, nie rób tego samodzielnie. Moskitiera nie jest też zabezpieczeniem przed wypadnięciem dziecka ani zwierzęcia."
        ]
      }
    ],
    benefits: [
      "Moskitiera pasuje za pierwszym razem, bo mierzymy właściwe miejsca.",
      "Okno i roleta działają tak jak przed montażem.",
      "Podarta siatka nie oznacza zakupu nowej moskitiery."
    ],
    areaNote: "Moskitiery montujemy w Krakowie i okolicy: w blokach, domach i na tarasach.",
    priceFactors: [
      "liczba i rodzaj moskitier",
      "sposób mocowania",
      "wymiary, zwłaszcza przy drzwiach tarasowych",
      "sama wymiana siatki lub nowa moskitiera"
    ],
    faq: [
      {
        question: "Czy zamontujecie moskitiery kupione gdzie indziej?",
        answer: "Napisz, jaki to typ i jakie ma wymiary. Najpierw trzeba sprawdzić, czy pasuje do okna i czy jest komplet mocowań."
      },
      {
        question: "Czy moskitiera przeszkadza roletom zewnętrznym?",
        answer: "Dobrze dobrana nie powinna. Dlatego przy pomiarze sprawdzamy prowadnice rolety i wolne miejsce przed ramą."
      },
      {
        question: "Czy trzeba wiercić w oknie?",
        answer: "Przy moskitierach ramkowych zwykle nie. Drzwiowe i przesuwne wymagają zazwyczaj wkrętów."
      },
      {
        question: "Kiedy umówić montaż?",
        answer: "Najlepiej wczesną wiosną, przed sezonem na owady."
      }
    ],
    relatedSlugs: [
      "moskitiery-krakow",
      "drzwi-balkonowe-krakow",
      "regulacja-okien-krakow"
    ]
  },
  {
    slug: "parapety-krakow",
    navLabel: "Parapety",
    onHomepage: true,
    tileTitle: "Parapety",
    tileDescription: "Parapety wewnętrzne i zewnętrzne. Pomiar, dobór, sprzedaż i montaż.",
    image: "/img/parapet-pod-oknem.jpg",
    imageAlt: "Kamienny parapet zewnętrzny pod szerokim oknem",
    heroTitle: "Parapety wewnętrzne i zewnętrzne w Krakowie",
    heroSubtitle: "Mierzymy, dobieramy i montujemy parapety wewnętrzne i zewnętrzne, także przy okazji wymiany okien.",
    metaTitle: "Parapety Kraków – wewnętrzne i zewnętrzne",
    metaDescription: "Parapety w Krakowie: PCV, MDF, kamień, konglomerat, stal i aluminium. Pomoc w wyborze, pomiar i sprzedaż. Zapytaj RAF-BUD o bezpłatną wycenę.",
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
        title: "Parapet zewnętrzny, czyli ochrona elewacji",
        paragraphs: [
          "Najwięcej szkód robi woda, która wpływa pod parapet albo spływa po ścianie. Dlatego parapet zewnętrzny musi mieć spadek, wystawać poza lico elewacji i mieć zakończenia boczne, które nie wpuszczają deszczu w ocieplenie.",
          "Jeżeli planujesz docieplenie domu, zaplanuj też nowe, głębsze parapety. Stare prawie zawsze okażą się za krótkie."
        ]
      },
      {
        title: "Jak dobrać głębokość parapetu wewnętrznego",
        paragraphs: [
          "Zbyt głęboki parapet nad grzejnikiem zatrzymuje ciepłe powietrze i sprzyja parowaniu szyb. Zwykle wystarczy, że wystaje kilka centymetrów poza ścianę. Jeśli chcesz szerszy, na przykład jako siedzisko lub blat, można zastosować kratki wentylacyjne."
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
        question: "Jaki parapet wybrać do kuchni i łazienki?",
        answer: "Najlepiej odporny na wilgoć: PCV, kamień lub konglomerat. MDF gorzej znosi stojącą wodę."
      },
      {
        question: "Czy parapet można wymienić bez wymiany okna?",
        answer: "Tak. Trzeba ostrożnie wyjąć stary parapet i zwykle uzupełnić tynk wokół niego."
      },
      {
        question: "Mój parapet zewnętrzny dudni podczas deszczu. Da się to poprawić?",
        answer: "Najczęściej tak. Pod parapetem brakuje podparcia lub warstwy tłumiącej. Pomaga ponowne osadzenie z matą wyciszającą lub właściwym podkładem."
      },
      {
        question: "Kiedy montować parapety przy wymianie okien?",
        answer: "Najlepiej od razu z oknami, bo obróbkę ościeży robi się wtedy raz."
      }
    ],
    relatedSlugs: [
      "montaz-parapetow-krakow",
      "obrobka-okien-krakow",
      "wymiana-okien-krakow"
    ],
    benefits: [
      "Materiał dobrany do miejsca: inny do kuchni, inny do sypialni, inny na zewnątrz.",
      "Właściwa głębokość nie blokuje ciepła z grzejnika i odprowadza wodę od ściany.",
      "Kolor dopasowany do okien, podłogi albo elewacji."
    ],
    areaNote: "Parapety dobieramy i mierzymy na miejscu, w Krakowie i okolicznych miejscowościach."
  },
  {
    onHomepage: false,
    slug: "montaz-parapetow-krakow",
    navLabel: "Montaż parapetów",
    tileTitle: "Montaż parapetów",
    tileDescription: "Wymiana i montaż parapetów wewnętrznych i zewnętrznych, ze spadkiem i uszczelnieniem.",
    image: "/img/parapet-zewnetrzny-brazowy.jpg",
    imageAlt: "Brązowy parapet zewnętrzny pod oknem w kolorze drewna",
    heroTitle: "Montaż parapetów w Krakowie",
    heroSubtitle: "Usuwamy stare parapety i montujemy nowe, wewnątrz i na zewnątrz. Zewnętrzne ustawiamy ze spadkiem, żeby woda nie trafiała w ścianę.",
    metaTitle: "Montaż parapetów Kraków – także wymiana starych",
    metaDescription: "Montaż parapetów wewnętrznych i zewnętrznych w Krakowie: demontaż starych, spadek, uszczelnienie i wykończenie. Zapytaj RAF-BUD o bezpłatną wycenę.",
    scopeTitle: "Co obejmuje montaż",
    scope: [
      {
        title: "Demontaż",
        description: "Wyjmujemy stary parapet z możliwie małym uszkodzeniem ściany."
      },
      {
        title: "Podłoże",
        description: "Oczyszczamy i wyrównujemy miejsce pod nowy parapet."
      },
      {
        title: "Docięcie",
        description: "Dopasowujemy długość i głębokość do wnęki."
      },
      {
        title: "Osadzenie",
        description: "Wewnętrzny w poziomie, zewnętrzny ze spadkiem na zewnątrz."
      },
      {
        title: "Uszczelnienie",
        description: "Zabezpieczamy styk z oknem i boki."
      },
      {
        title: "Wykończenie",
        description: "Uzupełniamy ubytki wokół parapetu."
      }
    ],
    signs: {
      title: "Kiedy wymienić parapet",
      items: [
        "pod oknem po deszczu pojawia się zaciek",
        "parapet zewnętrzny jest za krótki i woda spływa po ścianie",
        "blacha dudni podczas deszczu",
        "wewnętrzny parapet spuchł, pękł lub się rusza"
      ]
    },
    sections: [
      {
        title: "Parapet zewnętrzny: liczą się spadek i boki",
        paragraphs: [
          "Woda ma spłynąć z parapetu i oderwać się od niego przed elewacją. Potrzebny jest do tego spadek na zewnątrz i wysunięcie poza ścianę. Boki zamyka się zaślepkami lub wywinięciem, żeby deszcz nie wchodził w tynk i ocieplenie.",
          "Pod blachą powinno być pełne podparcie. Ogranicza ono dudnienie i chroni przed wgnieceniami."
        ]
      },
      {
        title: "Parapet wewnętrzny: podparcie i luz",
        paragraphs: [
          "Parapet osadza się na równej, nośnej warstwie, a nie na kilku placach pianki. Szeroki lub mocno wystający może wymagać wsporników. Przy ścianach zostawia się niewielki luz, bo materiał zmienia wymiary wraz z temperaturą.",
          "Nad grzejnikiem warto zadbać, żeby parapet nie zamykał drogi ciepłemu powietrzu do szyby."
        ]
      },
      {
        title: "Najlepszy moment na montaż",
        paragraphs: [
          "Najprościej wymienić parapety razem z oknami, przed obróbką ościeży. Przy ocieplaniu domu parapety zewnętrzne montuje się tak, żeby pasowały do nowej grubości ściany. Sama wymiana też jest możliwa, tylko trzeba doliczyć naprawę tynku."
        ]
      }
    ],
    benefits: [
      "Woda nie wchodzi pod okno i w ocieplenie.",
      "Parapet nie ugina się i nie dudni.",
      "Ściana wokół jest naprawiona, a nie zostawiona do poprawki."
    ],
    areaNote: "Parapety montujemy w Krakowie i okolicy, przy oknach w domach, blokach i lokalach.",
    priceFactors: [
      "liczba i długość parapetów",
      "materiał",
      "demontaż starych",
      "dostęp od zewnątrz i piętro",
      "zakres napraw tynku"
    ],
    faq: [
      {
        question: "Czy wykonujecie sam montaż parapetów?",
        answer: "Tak. Parapety można zamówić z montażem albo zapytać o montaż własnych. W tym drugim przypadku podaj materiał i wymiary."
      },
      {
        question: "Czy trzeba kuć ścianę przy wymianie parapetu?",
        answer: "Czasem w niewielkim zakresie, gdy stary parapet jest wpuszczony w ościeża. Ubytki uzupełniamy."
      },
      {
        question: "Czy parapety zewnętrzne montujecie na piętrze?",
        answer: "Zależy to od dostępu do okna. Napisz, które to piętro i czy okno się otwiera, a ustalimy sposób pracy."
      },
      {
        question: "Jak duży spadek powinien mieć parapet zewnętrzny?",
        answer: "Taki, żeby woda spływała od okna i nie stała na blasze. Dokładną wartość dobiera się do materiału i zaleceń producenta."
      }
    ],
    relatedSlugs: [
      "parapety-krakow",
      "obrobka-okien-krakow",
      "wymiana-okien-krakow"
    ]
  },
  {
    slug: "drzwi-balkonowe-krakow",
    navLabel: "Drzwi balkonowe",
    onHomepage: true,
    tileTitle: "Drzwi balkonowe",
    tileDescription: "Sprzedaż, montaż, regulacja i naprawa drzwi balkonowych.",
    image: "/img/drzwi-tarasowe-przesuwne.jpg",
    imageAlt: "Przesuwne drzwi tarasowe w ceglanym domu",
    heroTitle: "Drzwi balkonowe w Krakowie: montaż i naprawa",
    heroSubtitle: "Sprzedajemy i montujemy drzwi balkonowe, a te, które opadły lub się zacinają, regulujemy i naprawiamy.",
    metaTitle: "Montaż drzwi balkonowych Kraków – także naprawa",
    metaDescription: "Montaż drzwi balkonowych i tarasowych w Krakowie, regulacja opadających skrzydeł i naprawa okuć. Zapytaj RAF-BUD o bezpłatną wycenę.",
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
        title: "Dlaczego drzwi balkonowe opadają",
        paragraphs: [
          "Skrzydło drzwi jest wyższe i cięższe od okna, a otwiera się je po kilka razy dziennie. Cały ciężar wisi na zawiasach, więc po czasie dolny narożnik od strony klamki zaczyna ocierać o próg.",
          "Wczesna regulacja jest szybka. Odkładana latami kończy się przetartą uszczelką, uszkodzonym progiem i wymianą okuć."
        ]
      },
      {
        title: "Próg to newralgiczne miejsce",
        paragraphs: [
          "Przy wyjściu na taras i balkon woda oraz śnieg napierają bezpośrednio na dolną krawędź ramy. Poziom posadzki na zewnątrz, jej spadek i uszczelnienie pod progiem trzeba ustalić przed montażem. Jeśli taras dopiero powstaje, skontaktuj się z nami przed wylaniem posadzki."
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
        question: "Czy montujecie same drzwi balkonowe, bez wymiany okien?",
        answer: "Tak. Drzwi można wymienić osobno albo razem z oknem, które jest z nimi połączone."
      },
      {
        question: "Czy da się zamienić okno na drzwi balkonowe?",
        answer: "Technicznie często tak, przez wycięcie muru pod oknem. Ingerencja w ścianę budynku może wymagać formalności i zgody zarządcy, więc trzeba to sprawdzić przed zamówieniem."
      },
      {
        question: "Drzwi ciężko się zamykają. Czy trzeba je wymienić?",
        answer: "Zazwyczaj wystarczy regulacja i smarowanie okuć. Wymiana jest potrzebna dopiero przy wypaczonym profilu albo braku części."
      },
      {
        question: "Czy do drzwi balkonowych można dodać klamkę od zewnątrz?",
        answer: "W wielu systemach tak. Dostępne są też zatrzaski i pochwyty, które przytrzymują drzwi, gdy jesteś na balkonie."
      }
    ],
    relatedSlugs: [
      "regulacja-okien-krakow",
      "montaz-moskitier-krakow",
      "okna-aluminiowe-krakow"
    ],
    benefits: [
      "Drzwi nie zahaczają o próg i zamykają się jedną ręką.",
      "Szczelny próg chroni podłogę przed wodą i zimnem.",
      "Można od razu dodać moskitierę drzwiową albo niski próg."
    ],
    areaNote: "Drzwi balkonowe montujemy i naprawiamy w krakowskich blokach oraz w domach z tarasem w okolicy."
  },
  {
    slug: "obrobka-okien-krakow",
    navLabel: "Obróbka okien",
    onHomepage: true,
    tileTitle: "Obróbka okien",
    tileDescription: "Estetyczne wykończenie okien po montażu, od środka i od zewnątrz.",
    image: "/img/obrobka-okna-na-elewacji.jpg",
    imageAlt: "Ciemna obróbka wokół okien na ceglanej elewacji",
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
        title: "Dlaczego nie warto zostawiać odkrytej pianki",
        paragraphs: [
          "Pianka montażowa jest nieodporna na promieniowanie UV. Wystawiona na słońce żółknie, kruszy się i zaczyna chłonąć wodę. Dlatego obróbkę od strony elewacji dobrze jest wykonać możliwie szybko po montażu, gdy tylko pozwala na to pogoda."
        ]
      },
      {
        title: "Skąd się biorą pęknięcia wokół okien",
        paragraphs: [
          "Okno i mur pracują inaczej, gdy zmienia się temperatura. Jeżeli tynk dochodzi sztywno do ramy, na styku pojawia się rysa. Rozwiązaniem jest elastyczne oddzielenie obu materiałów: listwa przyokienna albo odpowiednia masa, a nie kolejna warstwa gipsu."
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
        question: "Jak szybko trzeba wykończyć okna po montażu?",
        answer: "Od strony elewacji możliwie szybko, bo słońce niszczy odsłoniętą piankę. Od środka można poczekać, na przykład do końca innych prac remontowych."
      },
      {
        question: "Czy obróbka jest wliczona w montaż?",
        answer: "Wyceniamy ją jako osobną pozycję, żeby było jasne, za co płacisz. Możesz zlecić montaż z obróbką albo sam montaż."
      },
      {
        question: "Czy po obróbce trzeba malować?",
        answer: "Ościeża zostawiamy przygotowane do malowania. Jeśli chcesz zlecić także malowanie, napisz o tym w zapytaniu."
      },
      {
        question: "Czy zrobicie samą obróbkę, bez wymiany okien?",
        answer: "Tak, napisz do nas i dołącz zdjęcia ościeży od środka i od zewnątrz."
      }
    ],
    relatedSlugs: [
      "montaz-okien-krakow",
      "parapety-krakow",
      "wymiana-okien-krakow"
    ],
    benefits: [
      "Pianka i styk z murem są osłonięte przed słońcem i wodą.",
      "Ściany wokół okna są równe i gotowe do malowania.",
      "Listwy przy ramie ograniczają pęknięcia tynku."
    ],
    areaNote: "Obróbkę okien wykonujemy w Krakowie i okolicy, także po montażu zrobionym przez inną ekipę."
  }
];

export const getServiceBySlug = (slug: string) => services.find((s) => s.slug === slug);

export const getRelatedServices = (service: Service, max = 3) =>
  service.relatedSlugs.map(getServiceBySlug).filter((s): s is Service => Boolean(s)).slice(0, max);

// Lista „Rodzaj usługi” w formularzu.
export const serviceOptions = [...services.map((s) => s.navLabel), "Ciepły montaż okien", "Inne / nie wiem, proszę o poradę"];
