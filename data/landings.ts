import type { SiteLang } from '@/lib/catalog-i18n';
import type { InsideBookStrings } from '@/components/InsideBook';

// Strony docelowe pod konkretne frazy („wykreślanki dla dzieci”, „sudoku dla
// seniorów”…) i strony serii, na które prowadzą drzwi ze strony głównej —
// trwały adres pod frazę:
// wstęp, książki, „jak wybrać”, FAQ (także jako FAQPage w JSON-LD).

export type LandingSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type Landing = {
  lang: SiteLang;
  slug: string; // adres: /<lang>/<slug>
  navLabel: string; // krótka nazwa do stopki i linku na stronie książki
  seoTitle: string; // bez „| ZALKA BOOKS” — dokleja go layout
  seoDescription: string;
  eyebrow: string;
  h1: string;
  intro: string[];
  booksHeading: string;
  bookSlugs: string[]; // w kolejności od najłatwiejszej
  // Zamiast jednej siatki: książki w grupach (np. po seriach) — każda grupa ma
  // nagłówek, krótki opis i opcjonalny link do strony serii. Wtedy bookSlugs = [].
  bookGroups?: { heading: string; description?: string; href?: string; linkLabel?: string; bookSlugs: string[] }[];
  // „Zajrzyj do środka” z otwartą książką, pod listą książek (seria dużym drukiem).
  inside?: InsideBookStrings;
  sections: LandingSection[];
  faqHeading: string;
  faq: { q: string; a: string }[];
  linksHeading: string;
  links: { href: string; label: string }[];
};

export const landings: Landing[] = [
  {
    lang: 'pl',
    slug: 'wykreslanki-dla-dzieci',
    navLabel: 'Wykreślanki dla dzieci',
    seoTitle: 'Wykreślanki dla dzieci 5, 6, 7 lat i starszych',
    seoDescription:
      'Wykreślanki dla dzieci od 5 do 13 lat: pięć poziomów serii Znajdź słówko!, tom świąteczny i darmowe plansze do druku. Jak dobrać poziom do wieku i umiejętności czytania.',
    eyebrow: 'Seria Znajdź słówko!',
    h1: 'Wykreślanki dla dzieci od 5 do 13 lat',
    intro: [
      'Wykreślanka to jedna z najprostszych łamigłówek: na planszy z literami trzeba odnaleźć ukryte słowa i je zakreślić. Dziecko nie potrzebuje do niej żadnych zasad poza jedną — szukaj. A przy okazji ćwiczy czytanie, spostrzegawczość i cierpliwość.',
      'Nasza seria Znajdź słówko! ma pięć poziomów, od pierwszych literek w wieku 5 lat po gęste plansze dla nastolatków. W każdym tomie jest 100 wykreślanek po polsku i rozwiązania na końcu książki.',
    ],
    booksHeading: 'Pięć poziomów i tom świąteczny',
    bookSlugs: [
      'znajdz-slowko-poziom-latwy',
      'znajdz-slowko-poziom-latwy-6-7',
      'znajdz-slowko-poziom-sredni-7-9',
      'znajdz-slowko-poziom-trudny-10',
      'znajdz-slowko-poziom-ekspert-13',
      'znajdz-slowko-swieta',
    ],
    sections: [
      {
        heading: 'Jak dobrać poziom?',
        paragraphs: ['Wiek to tylko wskazówka. Ważniejsze jest to, jak dziecko czyta:'],
        bullets: [
          '5–6 lat: dziecko zna litery albo dopiero je poznaje. Mała plansza (8×8), duże litery, krótkie, znajome słowa.',
          '6–7 lat: dziecko składa litery w słowa, zerówka lub pierwsza klasa. Słowa biegną tak, jak czytamy (od lewej i z góry), tylko jedno na planszy idzie po skosie.',
          '7–9 lat: dziecko czyta płynnie. Dłuższe słowa i większa plansza (13×13).',
          '10+: długie słowa we wszystkich kierunkach, także wspak.',
          '13+: najgęstsze plansze w serii (17×17), dla nastolatków i dorosłych, którzy lubią wyzwanie.',
        ],
      },
      {
        heading: 'Co dają wykreślanki?',
        paragraphs: [
          'Szukając słowa, dziecko wiele razy czyta je litera po literze i porównuje z planszą. To ten sam ruch oka, którego potrzebuje przy czytaniu, tylko w formie zabawy, a nie ćwiczenia. Do tego dochodzi skupienie na jednym zadaniu przez kilka minut i satysfakcja, gdy słowo w końcu się znajdzie.',
          'Wykreślanki nie wymagają ekranu, ładowarki ani dorosłego obok — dobrze sprawdzają się w podróży, w poczekalni i w spokojne popołudnie.',
        ],
      },
    ],
    faqHeading: 'Najczęstsze pytania',
    faq: [
      {
        q: 'Od jakiego wieku dziecko może rozwiązywać wykreślanki?',
        a: 'Najprostsze plansze sprawdzają się już u 5-latków, które znają litery. Dziecko, które jeszcze nie czyta, może szukać słów, porównując je litera po literze z listą — tak właśnie oswaja się z literkami.',
      },
      {
        q: 'Którą książkę wybrać, gdy waham się między dwoma poziomami?',
        a: 'Łatwiejszą. Dziecko, które samo rozwiąże pierwsze plansze, chętnie wraca do książki, a to, które od razu utknie, zwykle już do niej nie wraca.',
      },
      {
        q: 'Czy w książkach są rozwiązania?',
        a: 'Tak, każda książka ma na końcu rozwiązania wszystkich plansz z zaznaczonymi słowami.',
      },
      {
        q: 'Czy mogę najpierw sprawdzić, czy dziecku się spodoba?',
        a: 'Tak, w dziale Do pobrania są darmowe wykreślanki do wydrukowania dla dzieci 5–7 lat, z rozwiązaniami.',
      },
    ],
    linksHeading: 'Przeczytaj też',
    links: [
      { href: '/pl/materialy', label: 'Darmowe wykreślanki do druku dla dzieci 5–7 lat' },
      { href: '/pl/blog/wykreslanki-jaki-poziom-dla-dziecka', label: 'Jakie wykreślanki dla 5-, 7- i 10-latka? Jak dobrać poziom' },
      { href: '/pl/blog/wykreslanki-dla-dzieci', label: 'Wykreślanki dla dzieci – 6 powodów, dla których warto po nie sięgnąć' },
      { href: '/pl/blog/dziecko-nie-lubi-czytac', label: 'Jak pomóc dziecku, które nie lubi czytać – 5 zabaw z literami' },
      { href: '/pl/blog/lamiglowki-na-prezent-mikolajki-swieta', label: 'Łamigłówki na prezent na Mikołajki i pod choinkę' },
    ],
  },
  {
    lang: 'pl',
    slug: 'sudoku-dla-seniorow',
    navLabel: 'Sudoku dla seniorów',
    seoTitle: 'Sudoku dla seniorów – duży druk, trzy poziomy',
    seoDescription:
      'Sudoku dużym drukiem dla seniorów i osób ze słabszym wzrokiem: dwie zagadki na stronę, plansza 11 cm, trzy poziomy od rozgrzewki po bardzo trudne. Jak wybrać tom.',
    eyebrow: 'Sudoku dużym drukiem',
    h1: 'Sudoku dla seniorów, dużym drukiem',
    intro: [
      'Wiele książek z sudoku drukuje się drobno, po cztery albo sześć plansz na stronie. Przy słabszym wzroku rozwiązywanie zamienia się wtedy w mrużenie oczu. Nasze sudoku dużym drukiem mają dwie zagadki na stronę, planszę o szerokości około 11 cm i cyfry, które czyta się bez lupy.',
      'Seria ma trzy tomy na trzy poziomy, więc łatwo dobrać książkę do kogoś, kto dopiero zaczyna, i do kogoś, kto rozwiązuje sudoku od lat.',
    ],
    booksHeading: 'Trzy tomy, od rozgrzewki po bardzo trudne',
    bookSlugs: ['sudoku-duzym-drukiem-102', 'sudoku-duzym-drukiem-100', 'sudoku-duzym-drukiem-101'],
    inside: {
      eyebrow: 'Zajrzyj do środka',
      title: 'Duży druk, który naprawdę widać',
      text: 'Dwie zagadki na stronę, wyraźne kratki i cyfry, które nie męczą oczu. Tak wygląda środek naszych książek z sudoku dużym drukiem.',
      link: 'Zobacz książkę',
      slug: 'sudoku-duzym-drukiem-100',
    },
    sections: [
      {
        heading: 'Który tom wybrać?',
        bullets: [
          'Nr 102, rozgrzewka i łatwy: na początek. Wstęp krok po kroku pokazuje dwie proste metody — dobry wybór dla kogoś, kto sudoku jeszcze nie zna albo dawno nie rozwiązywał.',
          'Nr 100, łatwy i średni: na co dzień. Bezpieczny środek, gdy nie wiesz, jak dobrze obdarowywana osoba radzi sobie z sudoku.',
          'Nr 101, trudny i bardzo trudny: dla wprawnych. 60 trudnych i 60 bardzo trudnych zagadek, wstęp z metodami zaawansowanymi (pary, X-Wing, Swordfish, XY-Wing).',
        ],
      },
      {
        heading: 'Co znaczy u nas „duży druk”?',
        bullets: [
          'Dwie zagadki na stronę formatu zbliżonego do A4 (21,6 × 27,9 cm).',
          'Plansza szerokości około 11 cm, wyraźnie pogrubione bloki 3×3.',
          'W kratkach mieści się też ołówkowa notatka, gdy zagadka robi się trudniejsza.',
          'Każda zagadka ma dokładnie jedno rozwiązanie i da się ją rozwiązać samą logiką, bez zgadywania. Rozwiązania są na końcu książki.',
        ],
      },
    ],
    faqHeading: 'Najczęstsze pytania',
    faq: [
      {
        q: 'Czy te sudoku nadają się dla osoby, która nigdy ich nie rozwiązywała?',
        a: 'Tak, tom nr 102 zaczyna się od rozgrzewki, przy której wystarczy uważne patrzenie, a wstęp krok po kroku objaśnia zasady i dwie podstawowe metody.',
      },
      {
        q: 'Jak duża jest czcionka?',
        a: 'Plansza ma około 11 cm szerokości, a cyfry są wyraźnie większe niż w gazetowych sudoku. Większość osób rozwiązuje je bez lupy.',
      },
      {
        q: 'Czy rozwiązywanie sudoku ćwiczy pamięć?',
        a: 'Sudoku to ćwiczenie koncentracji i logicznego myślenia: trzeba trzymać w głowie kilka możliwości naraz i je sprawdzać. Wiele osób traktuje je jako codzienną porcję ruchu dla umysłu, bez ekranu.',
      },
      {
        q: 'Gdzie kupić te książki?',
        a: 'Wszystkie tomy są dostępne na Amazon.pl — linki są przy każdej książce powyżej.',
      },
    ],
    linksHeading: 'Przeczytaj też',
    links: [
      { href: '/pl/blog/sudoku-duzym-drukiem-dla-seniorow', label: 'Sudoku dużym drukiem dla seniorów i osób niedowidzących – jak wybrać poziom' },
      { href: '/pl/blog/lamiglowki-na-prezent-mikolajki-swieta', label: 'Łamigłówki na prezent: co dla kogo w rodzinie' },
      { href: '/pl/sudoku', label: 'Wszystkie książki z sudoku' },
    ],
  },
  {
    lang: 'de',
    slug: 'raetsel-grossdruck',
    navLabel: 'Rätsel im Großdruck',
    seoTitle: 'Rätselbücher im Großdruck – Sudoku und Wortsuche',
    seoDescription:
      'Rätselbücher in großer, gut lesbarer Schrift: Sudoku Großdruck in zwei Stufen, als Geschenkausgabe im Hardcover, und Weihnachts-Wortsuchrätsel. Ein Geschenk für Oma und Opa.',
    eyebrow: 'Großdruck',
    h1: 'Rätselbücher im Großdruck',
    intro: [
      'Viele Rätselhefte sind so klein gedruckt, dass das Rätseln schnell anstrengend wird. Unsere Großdruck-Bücher haben große, kräftige Ziffern und Buchstaben, viel Platz zum Schreiben und höchstens zwei Rätsel pro Seite.',
      'Hier finden Sie alle unsere deutschen Rätselbücher in großer Schrift: Sudoku für jeden Tag, eine Geschenkausgabe im Hardcover und Wortsuchrätsel für die Adventszeit.',
    ],
    booksHeading: 'Unsere Bücher im Großdruck',
    bookSlugs: ['sudoku-grossdruck-100', 'sudoku-grossdruck-103', 'weihnachts-wortsuchratsel'],
    inside: {
      eyebrow: 'Ein Blick hinein',
      title: 'Großdruck, den man wirklich lesen kann',
      text: 'Zwei Rätsel pro Seite, klare Kästchen und Ziffern, die die Augen schonen. So sehen unsere Sudoku-Bücher im Großdruck von innen aus.',
      link: 'Zum Buch',
      slug: 'sudoku-grossdruck-100',
    },
    sections: [
      {
        heading: 'Welches Buch passt?',
        bullets: [
          'Sudoku Großdruck, Band 100: 120 Rätsel, leicht und mittel, als Taschenbuch. Gut für alle, die gern täglich ein Sudoku lösen.',
          'Sudoku Großdruck, Geschenkausgabe: 150 Rätsel in drei Stufen (leicht, mittel, schwer), im festen Hardcover, mit Widmungsseite.',
          'Weihnachts-Wortsuchrätsel: 80 Wortsuchrätsel mit weihnachtlichen Themen, ein Rätsel pro Seite. Die Wörter verlaufen nur waagerecht, senkrecht oder diagonal, nie rückwärts.',
        ],
      },
      {
        heading: 'Wie groß ist „Großdruck“?',
        bullets: [
          'Seiten im Format 21,6 × 27,9 cm, also fast A4.',
          'Sudoku: zwei Rätsel pro Seite, jedes Gitter etwa 11 cm breit.',
          'Wortsuchrätsel: ein Rätsel pro Seite, Kästchen gut 1,1 cm, Wortliste in rund 18 pt.',
          'Alle Lösungen stehen am Ende des Buches.',
        ],
      },
    ],
    faqHeading: 'Häufige Fragen',
    faq: [
      {
        q: 'Braucht man zum Lösen eine Lupe?',
        a: 'In der Regel nicht. Die Gitter sind etwa 11 cm breit (Sudoku), die Buchstabenkästchen gut 1,1 cm (Wortsuche) – deutlich größer als in üblichen Rätselheften.',
      },
      {
        q: 'Eignen sich die Sudoku-Bücher für Einsteiger?',
        a: 'Ja. Band 100 beginnt mit leichten Rätseln und einer kurzen Anleitung. Die Geschenkausgabe hat keine Anleitung, beginnt aber ebenfalls mit 50 leichten Rätseln.',
      },
      {
        q: 'Sind Lösungen enthalten?',
        a: 'Ja, alle Bücher enthalten am Ende die Lösungen aller Rätsel.',
      },
      {
        q: 'Wo kann ich die Bücher kaufen?',
        a: 'Alle Bücher gibt es bei Amazon.de – die Links finden Sie bei jedem Buch oben.',
      },
    ],
    linksHeading: 'Mehr lesen',
    links: [
      { href: '/de/blog/weihnachts-wortsuchraetsel-grossdruck', label: 'Weihnachts-Wortsuchrätsel im Großdruck – 80 Rätsel für gemütliche Adventsabende' },
      { href: '/de/blog/sudoku-grossdruck-geschenkausgabe', label: 'Sudoku Großdruck als Geschenk – im festen Hardcover, mit Platz für Ihre Widmung' },
    ],
  },
  {
    lang: 'en',
    slug: 'large-print-sudoku',
    navLabel: 'Large print sudoku',
    seoTitle: 'Large Print Sudoku for Seniors – four books, every level',
    seoDescription:
      'Large print sudoku books for seniors and anyone with tired eyes: two puzzles per page, 11 cm (4.3 in) grids, levels from warm-up to very hard, plus a hardcover gift edition.',
    eyebrow: 'Large Print Sudoku',
    h1: 'Large print sudoku for seniors',
    intro: [
      'Many sudoku books squeeze four or six puzzles onto a page. With tired eyes, solving turns into squinting. Our large print sudoku books have two puzzles per page, grids about 11 cm (4.3 in) wide and digits you can read without a magnifying glass.',
      'There are four books — three levels and a hardcover gift edition — so it is easy to pick one for a complete beginner or for someone who has solved sudoku for years.',
    ],
    booksHeading: 'Four books, from warm-up to very hard',
    bookSlugs: ['large-print-sudoku-102', 'large-print-sudoku-100', 'large-print-sudoku-101', 'large-print-sudoku-103'],
    inside: {
      eyebrow: 'Look inside',
      title: 'Large print you can actually read',
      text: 'Two puzzles per page, clear grids and digits that are easy on the eyes. This is what the inside of our large print sudoku books looks like.',
      link: 'See the book',
      slug: 'large-print-sudoku-100',
    },
    sections: [
      {
        heading: 'Which book should I choose?',
        bullets: [
          'Set 102, warm-up and easy: for beginners. A step-by-step guide shows two simple methods and what to do when you get stuck.',
          'Set 100, easy and medium: for everyday solving. The safe choice if you are not sure how experienced the person is.',
          'Set 101, hard and very hard: for experienced solvers, with an introduction to pairs, X-Wing, Swordfish and XY-Wing.',
          'Gift Edition (Set 103): 150 puzzles in three levels, sturdy hardcover, a dedication page at the front.',
        ],
      },
      {
        heading: 'What “large print” means in our books',
        bullets: [
          'Two puzzles per page on 8.5 × 11 in pages.',
          'Grids about 11 cm (4.3 in) wide with bold 3×3 boxes.',
          'Room in the cells for small pencil notes when a puzzle gets tricky.',
          'Every puzzle has exactly one solution and can be solved by logic alone — no guessing. Full solutions at the back.',
        ],
      },
    ],
    faqHeading: 'Frequently asked questions',
    faq: [
      {
        q: 'Are these books good for someone who has never played sudoku?',
        a: 'Yes. Set 102 starts with warm-up puzzles where careful looking is enough, and its step-by-step introduction explains the rules and two basic methods.',
      },
      {
        q: 'How big is the print?',
        a: 'Each grid is about 11 cm (4.3 in) wide with two puzzles per page — noticeably larger than newspaper sudoku. Most people solve them without a magnifying glass.',
      },
      {
        q: 'Are the solutions included?',
        a: 'Yes, every book has complete solutions at the back.',
      },
      {
        q: 'Where can I buy them?',
        a: 'All books are available on Amazon.com — the links are next to each book above.',
      },
    ],
    linksHeading: 'Read more',
    links: [
      { href: '/en/free-printables', label: 'Free printable large print sudoku' },
      { href: '/en/blog/large-print-sudoku-for-every-level', label: 'Large Print Sudoku – big, clear puzzles at the right level for you' },
    ],
  },
  {
    lang: 'pl',
    slug: 'wykreslanki-tematyczne',
    navLabel: 'Wykreślanki tematyczne',
    seoTitle: 'Wykreślanki tematyczne dla dorosłych – prezent dla pasjonata',
    seoDescription:
      'Wykreślanki dla dorosłych wokół jednej pasji: Tak było w PRL-u! i Cała babcia dużym drukiem, Wielki połów dla wędkarza, Zdobywca Szczytów dla miłośnika gór. Pomysł na prezent.',
    eyebrow: 'Wykreślanki tematyczne',
    h1: 'Wykreślanki tematyczne dla dorosłych',
    intro: [
      'W zwykłej wykreślance słowa są przypadkowe. W naszych tematycznych każda plansza kręci się wokół jednej pasji, więc szukając słów, wraca się myślami do ulubionych szlaków albo łowisk.',
      'To dobry prezent dla kogoś, kogo trudno czymś zaskoczyć: dla rodziców i dziadków, którzy pamiętają PRL, dla babci, która zawsze ma czas dla wnuków, dla wędkarza, który ma już cały sprzęt, albo dla miłośnika gór, który zbiera odznaki. Rozwiązania są na końcu każdej książki.',
    ],
    booksHeading: 'Nasze książki',
    bookSlugs: ['tak-bylo-w-prl-u', 'wielki-polow', 'cala-babcia', 'zdobywca-szczytow'],
    sections: [
      {
        heading: 'Którą wybrać?',
        bullets: [
          'Tak było w PRL-u!: 60 wykreślanek dużym drukiem o codzienności w PRL-u, od meblościanki i Frani po kolonie i muzykę młodości, 32 ciekawostki i dyplom Przodownika Wykreślania. Prezent dla rodziców i dziadków.',
          'Wielki połów: 50 wykreślanek o rybach, sprzęcie i łowiskach, ciekawostki „Czy wiesz, że…” między planszami i dyplom Mistrza Wielkiego Połowu na końcu. Prezent dla taty, dziadka i kolegi znad wody.',
          'Cała babcia: 50 wykreślanek dużym drukiem o kuchni, robótkach, ogródku i wnukach, 41 ciekawostek i dyplom Najlepszej Babci na Świecie. Prezent na Dzień Babci, imieniny albo pod choinkę.',
          'Zdobywca Szczytów: 75 wykreślanek z nazwami szczytów polskich odznak turystycznych, od Korony Gór Polski po Koronę Gór Stołowych. Dla miłośników gór i zdobywców odznak.',
        ],
      },
    ],
    faqHeading: 'Najczęstsze pytania',
    faq: [
      {
        q: 'Czy to wykreślanki dla dzieci?',
        a: 'Nie, to książki dla dorosłych: słowa są tematyczne i dłuższe niż w wykreślankach dla dzieci. Dla dzieci mamy serię Znajdź słówko!.',
      },
      {
        q: 'Gdzie kupić te książki?',
        a: 'Wszystkie są dostępne na Amazon.pl — linki są przy każdej książce powyżej.',
      },
    ],
    linksHeading: 'Przeczytaj też',
    links: [
      { href: '/pl/blog/zdobywca-szczytow-wykreslanki-o-gorach', label: 'Jak zdobyć Koronę Gór Polski w kapciach? Poznaj „Zdobywcę Szczytów”' },
      { href: '/pl/blog/wielki-polow-prezent-dla-wedkarza', label: 'Prezent dla wędkarza, który ma już wszystko? Poznaj „Wielki połów”' },
      { href: '/pl/blog/cala-babcia-prezent-na-dzien-babci', label: 'Prezent na Dzień Babci i pod choinkę: wykreślanki „Cała babcia”' },
      { href: '/pl/blog/lamiglowki-na-prezent-mikolajki-swieta', label: 'Łamigłówki na prezent: co dla kogo w rodzinie' },
    ],
  },
  {
    lang: 'pl',
    slug: 'sudoku',
    navLabel: 'Książki z sudoku',
    seoTitle: 'Książki z sudoku – duży druk, mini, Killer i warianty',
    seoDescription:
      'Wszystkie nasze książki z sudoku w jednym miejscu: Sudoku dużym drukiem dla seniorów, klasyczne sudoku w czterech poziomach, Sudoku mini do kieszeni i Killer Sudoku.',
    eyebrow: 'Sudoku',
    h1: 'Książki z sudoku',
    intro: [
      'Sudoku wydajemy w dwóch seriach. Sudoku dużym drukiem to dwie duże plansze na stronę i cyfry, które czyta się bez lupy — dla seniorów, osób ze słabszym wzrokiem i na prezent. Sudoku i warianty to klasyka w zwykłym druku, poręczne sudoku mini i Killer Sudoku z sumami w klatkach.',
      'W obu seriach każda zagadka ma dokładnie jedno rozwiązanie, do którego dochodzi się samą logiką, a rozwiązania są na końcu książki.',
    ],
    booksHeading: 'Nasze serie',
    bookSlugs: [],
    bookGroups: [
      {
        heading: 'Sudoku dużym drukiem',
        description: 'Dwie zagadki na stronę, plansza szerokości około 11 cm. Trzy tomy, od rozgrzewki po bardzo trudne.',
        href: '/pl/sudoku-dla-seniorow',
        linkLabel: 'Jak wybrać tom',
        bookSlugs: ['sudoku-duzym-drukiem-102', 'sudoku-duzym-drukiem-100', 'sudoku-duzym-drukiem-101'],
      },
      {
        heading: 'Sudoku i warianty',
        description: 'Klasyczne sudoku w czterech poziomach, sudoku mini w poręcznym formacie i Killer Sudoku dla początkujących.',
        href: '/pl/blog/czym-jest-killer-sudoku',
        linkLabel: 'Czym jest Killer Sudoku',
        bookSlugs: ['sudoku-300-zagadek-200', 'sudoku-mini-600', 'killer-sudoku-400'],
      },
    ],
    sections: [
      {
        heading: 'Którą serię wybrać?',
        bullets: [
          'Sudoku dużym drukiem: gdy liczy się wygoda czytania — dla seniorów, przy słabszym wzroku albo na prezent dla babci i dziadka.',
          'Sudoku i warianty: gdy chcesz więcej zagadek w jednej książce, sudoku do torebki albo coś nowego po klasyce, jak Killer Sudoku.',
        ],
      },
      {
        heading: 'Sudoku klasyczne a Killer Sudoku',
        paragraphs: [
          'Warianty sudoku zostawiają klasyczną zasadę i dokładają do niej jedną nową — sumy, nieregularne bloki, przekątne. Ta sama plansza 9×9, a zupełnie inny sposób myślenia.',
        ],
        bullets: [
          'Sudoku klasyczne: wypełniasz planszę cyframi od 1 do 9 tak, by nie powtarzały się w wierszu, kolumnie ani bloku 3×3. Wystarczy logika, nie trzeba nic liczyć.',
          'Killer Sudoku: zasady klasycznego sudoku plus klatki zaznaczone przerywaną linią. Cyfry w każdej klatce muszą dać sumę podaną w jej rogu. To połączenie logiki z prostym liczeniem w pamięci.',
        ],
      },
      {
        heading: 'Od czego zacząć w serii Sudoku i warianty?',
        bullets: [
          'Sudoku – 300 zagadek: jeśli chcesz klasyki na długo. Cztery poziomy, od łatwego po bardzo trudny, i wstęp z metodami od podstaw po pary, trójki i X-Wing.',
          'Sudoku mini – 120 łatwych zagadek: jeśli chcesz mieć sudoku zawsze przy sobie. Poręczny format 145 × 205 mm, jedna duża plansza na stronę i krótki wstęp z dwiema prostymi metodami.',
          'Killer Sudoku – 150 łatwych zagadek: jeśli znasz sudoku i chcesz spróbować czegoś nowego. Zagadki mają cyfry startowe, a poradnik na początku objaśnia zasady, trzy podstawowe techniki i regułę 45.',
        ],
      },
    ],
    faqHeading: 'Najczęstsze pytania',
    faq: [
      {
        q: 'Od którego tomu zacząć, jeśli nigdy nie rozwiązywałem sudoku?',
        a: 'Od Sudoku dużym drukiem nr 102 (rozgrzewka i łatwy) albo Sudoku mini — obie książki mają wstęp krok po kroku z prostymi metodami.',
      },
      {
        q: 'Czy zagadki da się rozwiązać bez zgadywania?',
        a: 'Tak, każda zagadka ma dokładnie jedno rozwiązanie, do którego dochodzi się samą logiką.',
      },
      {
        q: 'Czy do Killer Sudoku trzeba dobrze liczyć?',
        a: 'Nie. Wystarczy dodawanie małych liczb, a w książce są tabele, które pokazują, z jakich cyfr może składać się suma klatki dwu-, trzy- i czteropolowej.',
      },
      {
        q: 'Co to jest reguła 45?',
        a: 'Cyfry od 1 do 9 sumują się do 45, więc suma każdego wiersza, kolumny i bloku też wynosi 45. Gdy znasz sumy prawie wszystkich klatek w bloku, z tej reguły wyliczysz brakującą cyfrę. Poradnik w książce pokazuje to na przykładach.',
      },
      {
        q: 'Gdzie kupić te książki?',
        a: 'Wszystkie są dostępne na Amazon.pl — linki są przy każdej książce powyżej.',
      },
    ],
    linksHeading: 'Zobacz też',
    links: [
      { href: '/pl/books/moje-pierwsze-sudoku', label: 'Moje pierwsze sudoku – sudoku dla dzieci od 5 lat' },
      { href: '/pl/blog/czym-jest-killer-sudoku', label: 'Czym jest Killer Sudoku? Zasady, reguła 45 i jak zacząć' },
      { href: '/pl/blog/sudoku-jigsaw-zasady', label: 'Sudoku Jigsaw – zasady i plansze do druku' },
      { href: '/pl/blog/lamiglowki-na-prezent-mikolajki-swieta', label: 'Łamigłówki na prezent: co dla kogo w rodzinie' },
    ],
  },
  {
    lang: 'pl',
    slug: 'wykreslanki-jezykowe',
    navLabel: 'Nauka języków',
    seoTitle: 'Nauka języków: wykreślanki i zeszyt do japońskiego',
    seoDescription:
      'Wykreślanki do nauki języków: hiszpańskie słówka A1–B1 z tłumaczeniem, 184 angielskie czasowniki nieregularne i niemiecki biznesowy. Do tego hiragana i katakana w 24 dni.',
    eyebrow: 'Nauka języków obcych',
    h1: 'Wykreślanki językowe i zeszyt do japońskiego pisma',
    intro: [
      'Słówko, które trzeba najpierw sobie przypomnieć, a potem wypatrzyć w planszy litera po literze, zostaje w głowie na dłużej niż to przeczytane na liście. Na tym opierają się nasze wykreślanki językowe.',
      'Hiszpański w wykreślankach to same wykreślanki ze słówkami i polskim tłumaczeniem pod planszą — na start. W książkach z serii Znajdź, zakreśl, zapamiętaj każda rozkładówka to plansza po lewej i zadania po prawej: uzupełniasz lukę w zdaniu, a potem szukasz brakującego słowa w planszy. Jeśli je znajdziesz, odpowiedź jest dobra.',
      'Hiragana i katakana w 24 dni to zeszyt do pisania: codziennie kilka nowych znaków kreska po kresce, ćwiczenia ze słówkami, a prawie każdego dnia także wykreślanka.',
    ],
    booksHeading: 'Nasze książki',
    bookSlugs: ['hiragana-i-katakana-w-24-dni', 'hiszpanski-w-wykreslankach-a1-a2', 'hiszpanski-w-wykreslankach-tom-2-a2-b1', 'znajdz-zakresl-zapamietaj-angielski-czasowniki', 'znajdz-zakresl-zapamietaj-niemiecki-biznesowy'],
    sections: [
      {
        heading: 'Którą wybrać?',
        bullets: [
          'Hiragana i katakana w 24 dni: dla młodzieży i dorosłych, którzy zaczynają japoński od zera. Oba alfabety kreska po kresce, 42 wykreślanki, ponad 900 słówek z polskim znaczeniem, powtórki i test końcowy.',
          'Hiszpański w wykreślankach: dla początkujących (A1–A2) i dla tych, którzy chcą odświeżyć hiszpański sprzed lat. 70 wykreślanek, 1120 słów z polskim tłumaczeniem pod planszą, rzeczowniki z rodzajnikiem, hiszpański z Hiszpanii. Poręczny format na wakacje.',
          'Hiszpański w wykreślankach. Tom 2: dla średnio zaawansowanych (A2–B1). 88 wykreślanek i 1408 nowych słów, ani jednego z tomu 1: praca, mieszkanie, zdrowie, media, podróże, sztuka i przyroda.',
          'Angielski – czasowniki nieregularne: dla młodzieży i dorosłych. 184 czasowniki (120 podstawowych i 64 zaawansowane) w 40 wykreślankach, 2 poziomy po 5 części, od wyszukiwania form do zdań z lukami w Past Simple i Present Perfect.',
          'Niemiecki – słownictwo biznesowe: dla osób na poziomie C1–C2. 32 wykreślanki i 576 zdań z lukami w pięciu częściach: słownictwo specjalistyczne, Funktionsverbgefüge, korespondencja, umowy i negocjacje, idiomy i fałszywi przyjaciele.',
        ],
      },
    ],
    faqHeading: 'Najczęstsze pytania',
    faq: [
      {
        q: 'Czy w książkach są rozwiązania?',
        a: 'Tak, każda książka ma rozwiązania wszystkich wykreślanek.',
      },
      {
        q: 'Jak sprawdzić, czy umiem już materiał?',
        a: 'W książkach z angielskim i niemieckim są dwa testy „Sprawdź się!”, a w zeszycie do japońskiego sześć powtórek i test końcowy z obu alfabetów. W książce z angielskim jest też tabela wszystkich form czasowników, a w książce z niemieckim słowniczek Funktionsverbgefüge.',
      },
      {
        q: 'Ile czasowników jest w książce z angielskim?',
        a: '184: 120 podstawowych i 64 zaawansowane.',
      },
    ],
    linksHeading: 'Zobacz też',
    links: [
      { href: '/pl/wykreslanki-dla-dzieci', label: 'Wykreślanki dla dzieci od 5 do 13 lat' },
      { href: '/pl/books', label: 'Wszystkie książki' },
    ],
  },
  {
    lang: 'de',
    slug: 'suchraetsel-fuer-kinder',
    navLabel: 'Suchrätsel für Kinder',
    seoTitle: 'Suchrätsel für Kinder ab 5 – Meine ersten Wortsuchrätsel',
    seoDescription:
      'Wortsuchrätsel für Kinder von 5 bis 7 Jahren: zwei Stufen mit je 60 Rätseln und 12 Bildern zum Ausmalen. Große Buchstaben, vertraute Wörter – Lesenlernen mit Spaß.',
    eyebrow: 'Meine ersten Wortsuchrätsel',
    h1: 'Suchrätsel für Kinder von 5 bis 7 Jahren',
    intro: [
      'Ein Wortsuchrätsel braucht nur eine Regel: Finde die versteckten Wörter im Buchstabengitter und kreise sie ein. Dabei üben Kinder ganz nebenbei Lesen, Aufmerksamkeit und Geduld.',
      'Unsere Reihe Meine ersten Wortsuchrätsel hat zwei Stufen für Kinder rund um die Einschulung. Jedes Buch enthält 60 Rätsel mit großen Buchstaben und vertrauten Wörtern – und 12 Bilder zum Ausmalen als Pause zwischendurch.',
    ],
    booksHeading: 'Zwei Stufen',
    bookSlugs: ['meine-ersten-wortsuchratsel-stufe-1', 'meine-ersten-wortsuchratsel-stufe-2'],
    sections: [
      {
        heading: 'Welche Stufe passt?',
        bullets: [
          'Stufe 1, 5–6 Jahre: für Kinder, die die Buchstaben kennen oder gerade kennenlernen. Große Buchstaben, kurze und vertraute Wörter.',
          'Stufe 2, 6–7 Jahre: für Kinder kurz vor oder nach der Einschulung. Festigt das Lesen mit einem übersichtlichen Gitter, das Lust auf mehr macht.',
        ],
      },
      {
        heading: 'Was bringen Wortsuchrätsel?',
        paragraphs: [
          'Beim Suchen liest das Kind jedes Wort mehrmals Buchstabe für Buchstabe und vergleicht es mit dem Gitter. Das ist dieselbe Augenbewegung wie beim Lesen – nur als Spiel statt als Übung. Dazu kommen ein paar Minuten Konzentration auf eine Aufgabe und die Freude, wenn das Wort endlich gefunden ist.',
        ],
      },
    ],
    faqHeading: 'Häufige Fragen',
    faq: [
      {
        q: 'Ab welchem Alter eignen sich Wortsuchrätsel?',
        a: 'Die einfachsten Rätsel passen schon für Fünfjährige, die Buchstaben kennen. Kinder, die noch nicht lesen, können die Wörter Buchstabe für Buchstabe mit der Liste vergleichen – so werden sie mit den Buchstaben vertraut.',
      },
      {
        q: 'Ich schwanke zwischen zwei Stufen. Welche soll ich nehmen?',
        a: 'Die leichtere. Ein Kind, das die ersten Rätsel allein schafft, greift gern wieder zum Buch.',
      },
      {
        q: 'Wo kann ich die Bücher kaufen?',
        a: 'Beide Bücher gibt es bei Amazon.de – die Links finden Sie bei jedem Buch oben.',
      },
    ],
    linksHeading: 'Mehr entdecken',
    links: [
      { href: '/de/raetsel-grossdruck', label: 'Rätselbücher im Großdruck – für Oma und Opa' },
      { href: '/de/books', label: 'Alle Bücher' },
    ],
  },
  {
    lang: 'en',
    slug: 'sudoku-variants',
    navLabel: 'Sudoku & variants',
    seoTitle: 'Sudoku Variants – Classic Sudoku, Killer Sudoku and Kakuro',
    seoDescription:
      'Classic sudoku in four levels, Killer Sudoku for beginners and Kakuro cross-sum puzzles. How the variants differ, where to start and which book to choose.',
    eyebrow: 'Sudoku & variants',
    h1: 'Sudoku and its variants',
    intro: [
      'Classic sudoku has one rule: every row, column and 3×3 box holds the digits 1 to 9 exactly once. Sudoku variants keep that rule and add one more — sums, cages, odd-shaped boxes. The same 9×9 grid, a completely different way of thinking.',
      'Here are our books with classic sudoku, its variants and their number-puzzle cousin, Kakuro. Every puzzle has exactly one solution, solvable by logic alone, with full solutions at the back.',
    ],
    booksHeading: 'Our books',
    bookSlugs: ['sudoku-300-puzzles-200', 'killer-sudoku-400-en', 'kakuro-puzzle-book-for-beginners'],
    sections: [
      {
        heading: 'How do they differ?',
        bullets: [
          'Classic sudoku: fill the grid with the digits 1 to 9 so that none repeats in a row, column or 3×3 box. Pure logic, no arithmetic.',
          'Killer Sudoku: the classic rules plus cages marked with dashed lines. The digits in each cage must add up to the number in its corner — logic with a little mental arithmetic.',
          'Kakuro: a crossword made of sums. Every white cell holds a digit from 1 to 9, the clues give the total of each run, and no digit may repeat within a run.',
        ],
      },
      {
        heading: 'Where should I start?',
        bullets: [
          'Sudoku – 300 Puzzles: if you want classic sudoku for a long time. Four levels from easy to very hard and an introduction from the basics to pairs, triples and the X-Wing.',
          'Killer Sudoku – 150 Easy Puzzles: if you know sudoku and want something new. Starting digits to get you going and a starter guide with three basic techniques and the rule of 45.',
          'Kakuro for Beginners: if you have never solved one. A step-by-step tutorial solves two full puzzles with you, then 192 puzzles grow from 6×6 to 10×10.',
        ],
      },
    ],
    faqHeading: 'Frequently asked questions',
    faq: [
      {
        q: 'Do I need to be good at maths for Killer Sudoku or Kakuro?',
        a: 'No. Adding small numbers is enough, and the books include tables of cage sums (Killer Sudoku) and sums with only one possible set of digits (Kakuro).',
      },
      {
        q: 'What is the rule of 45?',
        a: 'The digits 1 to 9 add up to 45, so every row, column and box does too. When you know the sums of almost all the cages in a box, this rule gives you the missing digit. The starter guide shows it with examples.',
      },
      {
        q: 'Are the puzzles solvable without guessing?',
        a: 'Yes, every puzzle has exactly one solution that you can reach by logic alone.',
      },
      {
        q: 'I am looking for sudoku with bigger digits.',
        a: 'Try our Large Print Sudoku series: two puzzles per page and grids about 11 cm (4.3 in) wide.',
      },
    ],
    linksHeading: 'Read more',
    links: [
      { href: '/en/blog/what-is-kakuro', label: 'What is Kakuro? The crossword made of numbers' },
      { href: '/en/large-print-sudoku', label: 'Large print sudoku for seniors' },
      { href: '/en/free-printables', label: 'Free printable puzzles' },
    ],
  },
  {
    lang: 'en',
    slug: 'spanish-word-search',
    navLabel: 'Spanish word search',
    seoTitle: 'Spanish Word Search Books – Vocabulary and Verbs',
    seoDescription:
      'Three Spanish word search books for English speakers: beginner vocabulary (A1–A2), intermediate vocabulary (A2–B1) and verb conjugation. How they work and where to start.',
    eyebrow: 'Learn Spanish the Fun Way',
    h1: 'Spanish word search books',
    intro: [
      'A word search makes you look at a word letter by letter, which is exactly what a new word in a foreign language needs. In these books every puzzle is one topic, and the list under the grid gives each Spanish word with its English meaning. Find it, circle it, say it out loud.',
      'The series has three volumes: two for vocabulary and one for verbs. All three use the Spanish of Spain with American English translations, keep accents and ñ in the grid, and have complete solutions at the back.',
    ],
    booksHeading: 'The three volumes',
    bookSlugs: ['spanish-word-search-beginner', 'spanish-word-search-intermediate', 'spanish-word-search-verbs'],
    sections: [
      {
        heading: 'How do the volumes differ?',
        bullets: [
          'Volume 1, Beginner (A1–A2): 1,431 everyday words in 87 puzzles — people, daily life, nature, food, home and city, free time. Words run forwards, down and diagonally, never backwards. Under every puzzle there is a phrase to say out loud.',
          'Volume 2, Intermediate (A2–B1): 1,461 new words in 84 puzzles — work and study, health, travel, the news, technology — plus false friends and look-alikes. Words also run diagonally upward, and under every puzzle there is a phrase to say out loud.',
          'Volume 3, Verbs (A2–B1): 1,256 verb forms in 78 puzzles, tense by tense. The clue gives the meaning and the verb, and you work out the form you are looking for, then use one form from the grid to complete a sentence. Words run in all 8 directions.',
        ],
      },
      {
        heading: 'Where should I start?',
        bullets: [
          'New to Spanish, or coming back after years: Volume 1.',
          'You know the everyday basics and want a much bigger vocabulary: Volume 2.',
          'You know the words but the verb endings will not stick: Volume 3. A one-page grammar table opens every part.',
        ],
      },
    ],
    faqHeading: 'Frequently asked questions',
    faq: [
      {
        q: 'Is it Spanish from Spain or Latin America?',
        a: 'The Spanish of Spain: el coche, el ordenador, el móvil, and vosotros in the verb volume. The translations are in American English.',
      },
      {
        q: 'Do the grids keep accents and ñ?',
        a: 'Yes. Words are spelled in the grid as they are written, with accents and ñ, so you see the real spelling every time.',
      },
      {
        q: 'Are nouns given with their articles?',
        a: 'Yes, in both vocabulary volumes every noun comes with el or la, so you learn the gender together with the word.',
      },
      {
        q: 'Are there solutions?',
        a: 'Every puzzle has its solution at the back of the book.',
      },
    ],
    linksHeading: 'Read more',
    links: [
      { href: '/en/books', label: 'All books in English' },
      { href: '/en/free-printables', label: 'Free printable puzzles' },
    ],
  },
  {
    lang: 'pl',
    slug: 'planery',
    navLabel: 'Planery i dzienniki',
    seoTitle: 'Planery i dzienniki do wypełniania – dziennik na 5 lat',
    seoDescription:
      'Dzienniki do wypełniania: Dziennik na 5 lat z pytaniem na każdy dzień, Nasze 100 marzeń dla dwojga, dziennik czytelniczy Na marginesie, Planer budżetu domowego, Planer ADHD, Planer nauki i zeszyt Kaligrafia.',
    eyebrow: 'Planery i dzienniki',
    h1: 'Planery i dzienniki do wypełniania',
    intro: [
      'Te książki nie mają zagadek ani rozwiązań na końcu. Wypełnia się je samemu albo we dwoje, a z czasem stają się zapisem tego, co się wydarzyło: odpowiedzi z pięciu kolejnych lat, marzeń spełnionych we dwoje, przeczytanych książek, domowych wydatków albo zwykłych dni.',
      'Dzienniki i planery są bez dat, więc zaczyna się je w dowolnym dniu, i mają twardą oprawę, która wytrzyma lata noszenia i zapisywania. Obok nich zeszyt Kaligrafia, w miękkiej oprawie, do ćwiczenia ładnego pisma. Wszystkie dobrze sprawdzają się jako prezent.',
    ],
    booksHeading: 'Nasze planery i dzienniki',
    bookSlugs: ['dziennik-na-5-lat', 'nasze-100-marzen', 'na-marginesie', 'planer-budzetu-domowego', 'planer-adhd', 'planer-nauki', 'kaligrafia'],
    sections: [
      {
        heading: 'Który wybrać?',
        bullets: [
          'Dziennik na 5 lat: na każdy dzień roku jedno pytanie i pięć miejsc na odpowiedzi, rok pod rokiem. Wystarczy minuta dziennie. Prezent dla mamy, przyjaciółki, siostry albo dla siebie.',
          'Nasze 100 marzeń: bucket list dla dwojga. Sto stron na wspólne marzenia, każde z planem, wspomnieniem i ramką na zdjęcie, a na start sto gotowych pomysłów. Prezent na ślub, rocznicę albo Walentynki.',
          'Na marginesie: dziennik czytelniczy na 52 książki. Recenzja na rozkładówce, półka, paszport czytelnika, bingo i Książkowe Oscary. Prezent dla mola książkowego.',
          'Planer budżetu domowego: 12 miesięcy po osiem stron, z planem, dziennikiem wydatków na każdy tydzień i podsumowaniem. Do tego poduszka finansowa, skarbonki na większe cele i spłata długów. Dla tych, którzy chcą wiedzieć, dokąd idą pieniądze.',
          'Planer ADHD: dwanaście tygodni dla głowy pełnej myśli. Cała strona na każdy dzień, trzy najważniejsze rzeczy, zrzut myśli i mapa tygodnia, a do tego rozbijanie zadań na małe kroki i menu dopaminowe. Dla tych, którym zwykły kalendarz nie wystarcza.',
          'Planer nauki: pół roku szkoły w jednym miejscu, od 4. klasy do matury. Zadania na każdy dzień, sprawdziany, oceny i powtórki, a co tydzień jedno krótkie wyzwanie. Prezent dla ucznia, także w środku roku szkolnego.',
          'Kaligrafia: zeszyt ćwiczeń ładnego pisma dla dorosłych, od szlaczków przez litery i połączenia do przysłów i cytatów z polskiej poezji. Najpierw po śladzie, potem samodzielnie.',
        ],
      },
    ],
    faqHeading: 'Najczęstsze pytania',
    faq: [
      {
        q: 'Czy dzienniki mają daty?',
        a: 'Nie. Dziennik na 5 lat ma na każdej stronie dzień i miesiąc, ale rok wpisujesz samodzielnie, więc zaczynasz kiedy chcesz. Nasze 100 marzeń i Na marginesie nie mają żadnych dat: dziennik czytelniczy wypełnisz w pół roku albo w trzy lata. Planer budżetu domowego starcza na 12 miesięcy, Planer ADHD na 12 tygodni, a Planer nauki na pół roku; wszystkie trzy też zaczniesz, kiedy chcesz.',
      },
      {
        q: 'Gdzie kupić te książki?',
        a: 'Wszystkie są dostępne na Amazon.pl — linki są przy każdej książce powyżej.',
      },
    ],
    linksHeading: 'Przeczytaj też',
    links: [
      { href: '/pl/blog/planer-adhd-jak-planowac', label: 'Planowanie, gdy masz ADHD – sześć prostych sposobów' },
      { href: '/pl/blog/dziennik-na-5-lat-jedno-pytanie-dziennie', label: 'Dziennik na 5 lat – jak działa i od kiedy zacząć' },
      { href: '/pl/blog/lamiglowki-na-prezent-mikolajki-swieta', label: 'Łamigłówki na prezent: co dla kogo w rodzinie' },
    ],
  },
];

// Strony docelowe, na których jest dana książka (także w grupach).
export function landingsWithBook(lang: SiteLang, bookSlug: string): Landing[] {
  return landings.filter(
    (landing) =>
      landing.lang === lang &&
      [landing.bookSlugs, ...(landing.bookGroups ?? []).map((group) => group.bookSlugs)].some((slugs) => slugs.includes(bookSlug)),
  );
}

export function getLanding(lang: SiteLang, slug: string): Landing {
  const landing = landings.find((l) => l.lang === lang && l.slug === slug);
  if (!landing) {
    throw new Error(`Brak strony docelowej /${lang}/${slug}`);
  }
  return landing;
}
