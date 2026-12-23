import type { FaqItem } from "@/types";

// Podstrony miejscowości. Każda ma WŁASNY temat, wstęp i pytania: strony różniące
// się tylko nazwą miasta Google traktuje jako „doorway pages” i obniża ich pozycje.
// Najlepsze, co możesz tu z czasem dodać, to opisy prawdziwych prac z danej okolicy.
// Kraków nie ma osobnej podstrony, bo jest głównym tematem strony głównej i usług.
export type LocalSeoPage = {
  slug: string;
  city: string;
  inCity: string; // „w Skawinie”
  lat: number;
  lon: number;
  metaTitle: string;
  metaDescription: string;
  heroSubtitle: string;
  topicTitle: string;
  intro: string[];
  faq: FaqItem[];
  featured: string[]; // slugi usług pokazywane jako pierwsze
};

export const krakow = { city: "Kraków", lat: 50.0614, lon: 19.9372 };

export const localSeoPages: LocalSeoPage[] = [
  {
    slug: "okna-skawina", city: "Skawina", inCity: "w Skawinie", lat: 49.9753, lon: 19.8283,
    metaTitle: "Okna Skawina – montaż, wymiana i serwis okien",
    metaDescription: "Montaż, wymiana i serwis okien w Skawinie. Okna PCV do bloków i domów, regulacja, uszczelki, parapety. Zapytaj RAF-BUD o bezpłatną wycenę.",
    heroSubtitle: "Wymiana okien w blokach i domach, regulacja i uszczelnianie. Skawina leży tuż za południową granicą Krakowa.",
    topicTitle: "Wymiana okien w bloku: od czego zacząć",
    intro: [
      "W Skawinie obok domów jednorodzinnych stoją osiedla bloków. W bloku wymianę zaczyna się nie od wyboru okna, lecz od pytania do administracji: jaki podział i kolor są dopuszczalne oraz czy trzeba zgłosić prace.",
      "Dopiero potem warto zamówić pomiar. Otwory w budynkach z płyty bywają podobne na papierze, ale w praktyce różnią się o centymetr lub dwa, a to wystarczy, żeby okno nie pasowało.",
      "Jeżeli okna mają kilkanaście lat i proste profile, sprawdź też serwis. Regulacja z nowymi uszczelkami często rozwiązuje problem przewiewów.",
    ],
    faq: [
      { question: "Czy trzeba wymieniać wszystkie okna w mieszkaniu naraz?", answer: "Nie. Można podzielić prace na etapy. Jedna większa wymiana oznacza za to jeden dojazd i jeden okres bałaganu." },
      { question: "Mam okna od dewelopera i czuję chłód przy ramie. Co zrobić?", answer: "Najpierw sprawdź, czy mieszkanie jest jeszcze objęte rękojmią, i zgłoś usterkę deweloperowi. Jeśli nie, zacznij od regulacji i kontroli złącza z murem." },
    ],
    featured: ["wymiana-okien-krakow", "regulacja-okien-krakow", "parapety-krakow"],
  },
  {
    slug: "okna-wieliczka", city: "Wieliczka", inCity: "w Wieliczce", lat: 49.9871, lon: 20.0647,
    metaTitle: "Okna Wieliczka – montaż okien i drzwi balkonowych",
    metaDescription: "Okna w Wieliczce: sprzedaż, montaż i serwis. Doradzamy przy domach na skarpie, dużych przeszkleniach i starszych budynkach. Bezpłatna wycena.",
    heroSubtitle: "Okna i drzwi tarasowe do domów, wymiana w starszych budynkach oraz serwis.",
    topicTitle: "Duże przeszklenia w domu na zboczu",
    intro: [
      "Wieliczka i jej okolice są pagórkowate, a dom na zboczu zwykle ma jedną ścianę otwartą na widok. To naturalne miejsce na duże przeszklenie albo wyjście na taras.",
      "Takie okno jest ciężkie i mocno wystawione na wiatr. Przed zamówieniem trzeba ustalić, na czym oprze się dolna krawędź ramy, jak odprowadzić wodę spod progu i czy od południa nie przyda się osłona przed słońcem.",
      "W zabytkowym centrum obowiązują inne zasady. Tam wygląd okien od ulicy może wymagać uzgodnienia z konserwatorem, więc warto zapytać o to przed pomiarem.",
    ],
    faq: [
      { question: "Czy duże okno tarasowe będzie zimne?", answer: "Nie musi. Decyduje współczynnik Uw całego okna i staranne wykonanie progu. Najwięcej ciepła ucieka zwykle przez źle podparty lub nieuszczelniony dół." },
      { question: "Kiedy zgłosić się w sprawie okien do nowego domu?", answer: "Najlepiej, gdy znasz już wymiary z projektu, ale przed ostatecznym murowaniem otworów. Wtedy łatwo skorygować wysokość progu i parapetu." },
    ],
    featured: ["drzwi-balkonowe-krakow", "sprzedaz-okien-krakow", "montaz-okien-krakow"],
  },
  {
    slug: "okna-niepolomice", city: "Niepołomice", inCity: "w Niepołomicach", lat: 50.034, lon: 20.2171,
    metaTitle: "Okna i moskitiery Niepołomice – montaż i serwis",
    metaDescription: "Okna, moskitiery i drzwi balkonowe w Niepołomicach. Pomiar, montaż i serwis. Sprawdź, jaką moskitierę wybrać, i zapytaj o bezpłatną wycenę.",
    heroSubtitle: "Moskitiery na wymiar, okna do nowych domów i serwis stolarki.",
    topicTitle: "Okna blisko puszczy: owady, cień i wilgoć",
    intro: [
      "Niepołomice sąsiadują z Puszczą Niepołomicką. Dla mieszkańców to spacer za rogiem, a dla okien trzy praktyczne sprawy: komary, więcej cienia i więcej wilgoci.",
      "Na owady pomaga dopasowana moskitiera. Do sypialni wystarczy zwykle ramkowa, a na taras wygodniejsza jest drzwiowa. Ważne, żeby przylegała na całym obwodzie, bo jedna szpara wystarczy.",
      "Tam, gdzie ściana długo pozostaje w cieniu drzew, uszczelki warto regularnie czyścić z nalotu, a otwory odwadniające w ramie sprawdzać po jesieni, kiedy zatykają je liście i igły.",
    ],
    faq: [
      { question: "Jaka siatka zatrzyma najdrobniejsze owady?", answer: "Siatka o gęstszym oczku. Trzeba pamiętać, że przepuszcza nieco mniej powietrza i światła niż standardowa. Powiedz nam, co Ci przeszkadza, a dobierzemy wariant." },
      { question: "Na uszczelkach pojawia się czarny nalot. Czy trzeba je wymienić?", answer: "Najpierw je umyj i osusz. Jeśli guma jest nadal sprężysta, wystarczy konserwacja. Twardą i popękaną uszczelkę lepiej wymienić." },
    ],
    featured: ["moskitiery-krakow", "drzwi-balkonowe-krakow", "serwis-okien-krakow"],
  },
  {
    slug: "okna-zabierzow", city: "Zabierzów", inCity: "w Zabierzowie", lat: 50.1136, lon: 19.7986,
    metaTitle: "Okna Zabierzów – ciche okna, montaż i serwis",
    metaDescription: "Okna w Zabierzowie z myślą o ciszy: dobór szyb akustycznych, montaż, wymiana i serwis. Zapytaj RAF-BUD o pomiar i bezpłatną wycenę.",
    heroSubtitle: "Dobór okien z myślą o hałasie, montaż i serwis w Zabierzowie i sąsiednich miejscowościach.",
    topicTitle: "Jak wyciszyć dom przy lotnisku i linii kolejowej",
    intro: [
      "Gmina Zabierzów leży między lotniskiem w Balicach, autostradą i linią kolejową. Jeżeli hałas przeszkadza w domu, okna są pierwszym miejscem do sprawdzenia, bo zwykle są najsłabszym punktem ściany.",
      "Trzecia szyba sama w sobie nie wycisza. Pomagają szyby o różnej grubości i szyby laminowane, a do tego szczelny montaż. Przy porównywaniu ofert pytaj o wskaźnik izolacyjności akustycznej Rw całego okna, a nie samej szyby.",
      "Zacznij od sypialni od strony źródła dźwięku. Pamiętaj też o nawiewnikach i roletach, bo zwykły nawiewnik potrafi zniweczyć efekt cichej szyby. Dostępne są wersje akustyczne.",
    ],
    faq: [
      { question: "Czy wystarczy wymienić same szyby na cichsze?", answer: "Czasem tak, jeśli rama i okucia są w dobrym stanie, a profil przyjmie grubszy i cięższy pakiet. Trzeba to sprawdzić na miejscu." },
      { question: "Czy regulacja okien zmniejszy hałas?", answer: "Jeżeli skrzydło nie dociska równo do uszczelek, to tak. Dźwięk przechodzi tymi samymi szparami co powietrze, dlatego od regulacji warto zacząć." },
    ],
    featured: ["sprzedaz-okien-krakow", "wymiana-okien-krakow", "regulacja-okien-krakow"],
  },
  {
    slug: "okna-zielonki", city: "Zielonki", inCity: "w Zielonkach", lat: 50.1178, lon: 19.9219,
    metaTitle: "Okna Zielonki – ciepły montaż w nowych domach",
    metaDescription: "Okna do nowych domów w Zielonkach: pomiar, sprzedaż, ciepły montaż i obróbka. Sprawdź, co ustalić przed zamówieniem. Bezpłatna wycena.",
    heroSubtitle: "Okna do nowych i rozbudowywanych domów na północ od Krakowa.",
    topicTitle: "Okna do nowego domu: co ustalić przed zamówieniem",
    intro: [
      "Zielonki graniczą z Krakowem od północy i chętnie wybierają je osoby budujące dom. Na budowie okna zamawia się raz, a błędy poprawia latami, więc dobrze jest wcześniej zadać kilka pytań.",
      "Po pierwsze położenie okna w ścianie. Rama wysunięta w stronę ocieplenia ogranicza mostek cieplny, ale wymaga odpowiedniego mocowania. Po drugie poziom gotowej podłogi, od którego zależy próg drzwi tarasowych. Po trzecie rolety, bo skrzynkę trzeba przewidzieć w otworze.",
      "W ocieplanych domach warto rozważyć ciepły montaż z taśmami. Koszt taśm jest niewielki wobec ceny okien, a po otynkowaniu ścian nie da się ich już dołożyć bez kucia.",
    ],
    faq: [
      { question: "Czy okna montuje się przed ociepleniem, czy po?", answer: "Najczęściej przed ociepleniem elewacji, żeby izolacja mogła zajść na ramę. Szczegóły zależą od tego, w której warstwie ściany stoi okno." },
      { question: "Czy zmierzycie okna na podstawie projektu?", answer: "Projekt wystarczy do wstępnej wyceny. Do zamówienia potrzebny jest pomiar gotowych otworów." },
    ],
    featured: ["montaz-okien-krakow", "sprzedaz-okien-krakow", "obrobka-okien-krakow"],
  },
  {
    slug: "okna-modlniczka", city: "Modlniczka", inCity: "w Modlniczce", lat: 50.1222, lon: 19.8625,
    metaTitle: "Okna Modlniczka – montaż okien w domach i lokalach",
    metaDescription: "Montaż i serwis okien w Modlniczce: domy, biura i lokale usługowe. Regulacja, naprawa okuć i wymiana uszczelek. Zapytaj o bezpłatną wycenę.",
    heroSubtitle: "Okna w domach, biurach i lokalach usługowych oraz serwis stolarki, z której korzysta wiele osób.",
    topicTitle: "Okna w biurze i lokalu zużywają się szybciej",
    intro: [
      "W Modlniczce domy sąsiadują z obiektami handlowymi i firmami. Okno w biurze czy lokalu otwiera wiele osób dziennie, zwykle bez zastanowienia, czy klamka jest w dobrym położeniu.",
      "Dlatego pierwsze psują się klamki, zawiasy i drzwi, a nie same okna. Regularny przegląd okuć jest tańszy niż naprawa skrzydła, które wypadło z zawiasu w środku dnia pracy.",
      "Jeśli zgłaszasz kilka okien naraz, przygotuj ich listę z krótkim opisem usterki i nazwą producenta okuć. Ułatwi to dobór części.",
    ],
    faq: [
      { question: "Czy obsługujecie też firmy?", answer: "Tak, napisz w formularzu, ile okien wymaga sprawdzenia i w jakich godzinach można wykonać prace." },
      { question: "Jak ograniczyć uszkodzenia klamek w biurze?", answer: "Pomaga blokada błędnego położenia klamki i ogranicznik otwierania. Oba elementy często można dodać do istniejących okien." },
    ],
    featured: ["serwis-okien-krakow", "naprawa-okien-krakow", "montaz-okien-krakow"],
  },
  {
    slug: "okna-mogilany", city: "Mogilany", inCity: "w Mogilanach", lat: 49.9394, lon: 19.8919,
    metaTitle: "Okna Mogilany – szczelny montaż i uszczelnianie",
    metaDescription: "Okna w Mogilanach: montaż odporny na wiatr i deszcz, uszczelnianie, regulacja i wymiana. Zapytaj RAF-BUD o pomiar i bezpłatną wycenę.",
    heroSubtitle: "Szczelne okna do domów na wzniesieniu, regulacja i uszczelnianie.",
    topicTitle: "Dom na wzgórzu a wiatr i zacinający deszcz",
    intro: [
      "Mogilany leżą na wzniesieniu przy drodze z Krakowa w stronę Zakopanego. Widoki są tu świetne, ale odsłonięty dom przyjmuje na siebie więcej wiatru i deszczu niż budynek w dolinie.",
      "Przy silnym wietrze widać każdą niedoróbkę: słaby docisk skrzydła, sparciałą uszczelkę, nieszczelność pod parapetem. Zwróć uwagę, czy przecieka samo okno, czy woda wchodzi obok ramy. To dwa różne problemy i dwie różne naprawy.",
      "Do nowych okien w takim miejscu warto wybrać wyższą klasę odporności na wiatr i wodoszczelności, a przy montażu zastosować taśmę od zewnątrz.",
    ],
    faq: [
      { question: "Podczas burzy na parapecie pojawia się woda. Co sprawdzić?", answer: "Zacznij od otworów odwadniających w dolnej części ramy, bo często są zatkane. Jeśli są drożne, przyczyną może być docisk skrzydła, uszczelka albo styk ramy z murem." },
      { question: "Okno gwiżdże przy wietrze. Czy to groźne?", answer: "Zwykle nie, ale oznacza szczelinę. Najczęściej pomaga regulacja docisku lub wymiana uszczelki." },
    ],
    featured: ["montaz-okien-krakow", "serwis-okien-krakow", "obrobka-okien-krakow"],
  },
  {
    slug: "okna-myslenice", city: "Myślenice", inCity: "w Myślenicach", lat: 49.8337, lon: 19.9383,
    metaTitle: "Okna Myślenice – wymiana okien i parapetów",
    metaDescription: "Wymiana okien i parapetów w Myślenicach: pomiar, montaż i obróbka. Sprawdź, jak połączyć wymianę z ociepleniem. Bezpłatna wycena.",
    heroSubtitle: "Wymiana okien w starszych domach, parapety i obróbka przy okazji remontu.",
    topicTitle: "Wymiana okien razem z ociepleniem domu",
    intro: [
      "W Myślenicach i okolicznych miejscowościach jest wiele domów, które właściciele stopniowo modernizują: dach, ogrzewanie, elewacja, okna. Kolejność ma znaczenie.",
      "Najwygodniej wymienić okna przed ociepleniem elewacji. Można wtedy zasłonić izolacją styk ramy z murem i od razu założyć głębsze parapety zewnętrzne. Odwrotna kolejność oznacza rozkuwanie świeżego tynku.",
      "Jeżeli elewacja jest już gotowa, wymiana nadal jest możliwa, ale demontaż wymaga więcej ostrożności, a obróbka zewnętrzna więcej pracy.",
    ],
    faq: [
      { question: "Czy stare parapety zewnętrzne pasują po ociepleniu?", answer: "Zwykle nie, bo ściana robi się grubsza. Parapet musi wystawać poza nową elewację, żeby woda nie spływała po tynku." },
      { question: "Czy zostawić stare okna w piwnicy i garażu?", answer: "W nieogrzewanych pomieszczeniach często można. Wymiana ma tam sens głównie wtedy, gdy okna przeciekają albo nie dają się zamknąć." },
    ],
    featured: ["wymiana-okien-krakow", "parapety-krakow", "obrobka-okien-krakow"],
  },
  {
    slug: "okna-wadowice", city: "Wadowice", inCity: "w Wadowicach", lat: 49.8833, lon: 19.4931,
    metaTitle: "Okna Wadowice – wymiana, montaż i serwis okien",
    metaDescription: "Wymiana, montaż i serwis okien w Wadowicach. Podpowiadamy, co sprawdzić w starszej kamienicy przed zamówieniem okien. Bezpłatna wycena.",
    heroSubtitle: "Wymiana okien w starszych budynkach, montaż w nowych domach i serwis.",
    topicTitle: "Nowe okna w starej kamienicy",
    intro: [
      "Wokół wadowickiego rynku stoją kamienice, w których okna są częścią charakteru elewacji. Przed wymianą trzeba zapytać zarządcę, a w budynku zabytkowym także konserwatora, o podział, kolor i materiał.",
      "W grubych murach często spotyka się węgarek, czyli występ zasłaniający ramę od zewnątrz. Jeśli pomiar go pominie, nowe okno będzie miało wyraźnie mniej szyby niż stare.",
      "Pod starą ramą zwykle kryją się ubytki muru. Dobrze jest z góry założyć, że ościeża będą wymagały naprawy i wykończenia.",
    ],
    faq: [
      { question: "Czy nowe okna mogą wyglądać jak stare drewniane?", answer: "Można odtworzyć podział i szprosy oraz dobrać okleinę drewnopodobną. Jeśli konserwator wymaga drewna, trzeba zastosować okna drewniane." },
      { question: "Czy nowe okna zmniejszą ilość światła?", answer: "Mogą, bo profile PCV bywają szersze od drewnianych. Dlatego warto porównać wysokość i szerokość profili, a otwór dokładnie zmierzyć." },
    ],
    featured: ["wymiana-okien-krakow", "obrobka-okien-krakow", "serwis-okien-krakow"],
  },
  {
    slug: "okna-kalwaria-zebrzydowska", city: "Kalwaria Zebrzydowska", inCity: "w Kalwarii Zebrzydowskiej", lat: 49.8664, lon: 19.6767,
    metaTitle: "Okna Kalwaria Zebrzydowska – montaż i serwis",
    metaDescription: "Okna w Kalwarii Zebrzydowskiej, gdzie mamy bazę: sprzedaż, montaż, parapety i serwis. Zapytaj RAF-BUD o pomiar i bezpłatną wycenę.",
    heroSubtitle: "Tu mamy bazę i stąd dojeżdżamy do klientów. Sprzedaż, montaż i serwis okien na miejscu.",
    topicTitle: "Jak dopasować okna do drewna we wnętrzu",
    intro: [
      "Kalwaria Zebrzydowska to baza RAF-BUD. Klienci stąd i z sąsiednich miejscowości mają do nas najbliżej.",
      "Miasto od pokoleń słynie z mebli. Tam, gdzie w domu jest dużo drewna, zwykłe białe okno czasem wygląda jak ciało obce.",
      "Rozwiązaniem są profile PCV w okleinie drewnopodobnej, także tylko od środka. Od zewnątrz mogą pozostać białe albo grafitowe. Próbkę okleiny najlepiej oglądać w domu, przy dziennym świetle i obok mebli, a nie w katalogu.",
      "Do tego dochodzi parapet. Może powtarzać kolor okna, podłogi albo blatu. Dobrze sprawdza się zasada, żeby odcieni drewna w jednym pokoju nie było więcej niż dwa.",
    ],
    faq: [
      { question: "Czy okleina na oknach blaknie?", answer: "Okleiny są projektowane z myślą o słońcu, ale ciemne kolory mocniej się nagrzewają. Od strony południowej zapytaj o warunki gwarancji producenta." },
      { question: "Czy okna w okleinie są trudniejsze w czyszczeniu?", answer: "Nie. Wystarczy miękka ściereczka i łagodny detergent. Nie używaj środków ściernych ani rozpuszczalników." },
    ],
    featured: ["sprzedaz-okien-krakow", "parapety-krakow", "montaz-okien-krakow"],
  },
  {
    slug: "okna-andrychow", city: "Andrychów", inCity: "w Andrychowie", lat: 49.855, lon: 19.3414,
    metaTitle: "Okna Andrychów – ciepłe okna, wymiana i serwis",
    metaDescription: "Ciepłe okna w Andrychowie: wymiana, montaż, uszczelnianie i regulacja. Dowiedz się, skąd ucieka ciepło, i zapytaj o bezpłatną wycenę.",
    heroSubtitle: "Ciepłe okna, uszczelnianie i serwis u podnóża Beskidu Małego.",
    topicTitle: "Skąd ucieka ciepło: szyba, rama czy montaż",
    intro: [
      "Andrychów leży u podnóża Beskidu Małego, więc zimą szczelne okna szybko się doceni. Zanim jednak zdecydujesz o wymianie, sprawdź, którędy naprawdę ucieka ciepło.",
      "Chłód ciągnący od środka szyby to kwestia pakietu szybowego. Zimny powiew przy krawędzi skrzydła wskazuje na uszczelki lub regulację. Jeśli zimna jest ściana tuż obok ramy, problem leży w montażu.",
      "Sprawdzenie zajmuje kilka minut w wietrzny, mroźny dzień: wystarczy powoli przesunąć dłoń wzdłuż ramy i zanotować miejsca, w których czuć powiew. Taka notatka bardzo ułatwia rozmowę o naprawie.",
    ],
    faq: [
      { question: "Szyby parują od środka. Czy to wina okien?", answer: "Najczęściej to znak zbyt wilgotnego powietrza i słabej wentylacji. Pomaga wietrzenie, nawiewniki i odsłonięcie grzejnika. Para między szybami oznacza za to uszkodzony pakiet." },
      { question: "Czy da się uszczelnić okno od strony muru bez wymiany?", answer: "Często tak. Trzeba odsłonić złącze, usunąć starą piankę, uzupełnić izolację i na nowo wykończyć ościeże." },
    ],
    featured: ["serwis-okien-krakow", "wymiana-okien-krakow", "montaz-okien-krakow"],
  },
  {
    slug: "okna-krzeszowice", city: "Krzeszowice", inCity: "w Krzeszowicach", lat: 50.1422, lon: 19.6317,
    metaTitle: "Okna Krzeszowice – serwis, naprawa i wymiana",
    metaDescription: "Serwis, regulacja i wymiana okien w Krzeszowicach. Podpowiadamy, kiedy naprawa wystarczy, a kiedy lepiej kupić nowe okna. Bezpłatna wycena.",
    heroSubtitle: "Naprawy, regulacja i wymiana okien w domach i mieszkaniach na zachód od Krakowa.",
    topicTitle: "Pierwsza generacja okien PCV: naprawić czy wymienić",
    intro: [
      "W wielu domach w Krzeszowicach i okolicy nadal działają okna PCV z początku ich popularności. Część z nich ma przed sobą jeszcze lata pracy, a część tylko udaje, że się domyka.",
      "O naprawie warto myśleć, gdy profile są proste, a problemem jest klamka, uszczelka lub okucie. O wymianie, gdy skrzydło jest wygięte, okuć nie da się już dokupić albo okno ma jeszcze stare, zimne szyby.",
      "Jest też droga pośrednia: wymiana samych pakietów szybowych na cieplejsze. Ma sens, jeśli rama jest w dobrym stanie i mieści nową szybę.",
    ],
    faq: [
      { question: "Jak sprawdzić, ile lat ma okno?", answer: "Data produkcji bywa nadrukowana na ramce między szybami. Podaj ją w zapytaniu." },
      { question: "Czy części do starych okien są jeszcze dostępne?", answer: "Do wielu systemów tak, a do części istnieją zamienniki. Oznaczenie producenta na okuciach pozwala to sprawdzić." },
    ],
    featured: ["naprawa-okien-krakow", "regulacja-okien-krakow", "wymiana-okien-krakow"],
  },
];

export const getLocalSeoPageBySlug = (slug: string) => localSeoPages.find((p) => p.slug === slug);
/** Wszystkie miejscowości, Kraków na pierwszym miejscu — mapa, stopka i dane strukturalne. */
export const allCities = [krakow, ...localSeoPages];
