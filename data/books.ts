import type { BookSeries } from '@/data/series';

export type BookCategory =
  | 'wykreslanki'
  | 'sudoku'
  | 'labirynty'
  | 'kolorowanki'
  | 'laczenie-kropek'
  | 'nauka-jezykow'
  | 'obrazki-logiczne'
  | 'planery'
  | 'pismo'
  | 'inne';

export type BookAudience = 'dzieci' | 'dorosli' | 'duzy-druk';

// Język, w którym napisana jest książka (treść zagadek, nie strona sklepu).
export type BookLang = 'pl' | 'de' | 'en';

export type Book = {
  slug: string; // np. "znajdz-slowko-poziom-latwy"
  // Data wydania na KDP (z opublikowano_<data>.txt w repo word-search), RRRR-MM-DD.
  // Katalog stawia na górze serię z najnowszą książką. Książka „wkrótce” —
  // planowana data.
  publishedAt: string;
  title: string; // "Znajdź słówko!"
  // Nazwisko z okładki (pseudonim z Dane.txt w repo word-search) — do schema.org Book.
  author: string;
  // Tytuł na karcie w katalogu, gdy kilka książek ma ten sam `title` —
  // bez niego pięć kart „Znajdź słówko!” wygląda (i linkuje) identycznie.
  cardTitle?: string; // "Znajdź słówko! 5–6 lat"
  subtitle: string; // "Poziom najłatwiejszy"
  // Dłuższy podtytuł tylko na stronie książki; karty i wachlarz używają `subtitle`.
  detailSubtitle?: string;
  ageRange: string; // "5–6 lat"
  category: BookCategory;
  series: BookSeries; // seria (data/series.ts) — katalog grupuje według niej
  audience: BookAudience;
  lang: BookLang; // język treści książki
  // Wspólny klucz wydań tej samej książki w różnych językach (te same zagadki,
  // inny język), np. 'sudoku-100'. Strony wydań wskazują się nawzajem przez
  // hreflang, żeby Google pokazał Niemcowi wydanie DE, a nie PL.
  edition?: string;
  description: string;
  features: string[]; // np. ["100 wykreślanek", "Duża czcionka", ...]
  coverImage: string; // /public/covers/<slug>.webp — nazwa pliku równa slugowi
  // Proporcje okładki na stronie książki, gdy nie jest bliska 3:4 (planery 6 × 9"
  // w twardej oprawie) — bez tego ramka 3:4 ucina tytuł. Np. '850/1353'.
  coverAspect?: string;
  amazonUrl: string;
  featured: boolean;
  comingSoon?: boolean;
  // Znaczek „Nasz bestseller”: co najmniej 10 egzemplarzy sprzedanych w jednym
  // miesiącu według raportu KDP (Kate 2026-12-23). Raz zdobyty zostaje.
  // Liczba to miejsce według sprzedaży — kolejność na stronie głównej.
  bestseller?: number;
  formatInches: string; // np. '8,5 × 11 cala'
  hardcover?: boolean; // twarda oprawa (wydania prezentowe) — inny format, oprawa i schema.org
  pageCount: number;
  isbn?: string; // ISBN wydania drukowanego (ze strony redakcyjnej PDF-a)
  // Przykładowe strony do podglądu „Zajrzyj do środka” (WebP w /public/samples/<slug>/).
  // Bez tego pola przycisk prowadzi na Amazon.
  // Wybierane parami jako prawdziwe rozkładówki z PDF-a (strona parzysta, potem
  // następna nieparzysta), żeby sąsiednie miniatury były sąsiednimi stronami.
  samplePages?: string[];
  // Od której strony przykładowej (od 1) zaczyna się pasek miniatur, gdy pierwsze
  // strony to sam tekst: najpierw plansze, wstęp na końcu paska. Przewracana
  // książka zostaje w kolejności druku.
  sampleStart?: number;
  // Sekcja „Dla kogo jest ta książka?” pod głównym blokiem. `easier` / `harder`
  // to slugi sąsiednich poziomów, pokazywanych jako miniatury z linkami.
  forWhom?: {
    paragraphs: string[];
    easier?: string;
    harder?: string;
  };
  // Opcjonalne nadpisania metadanych SEO. Tytuł bez sufiksu „| ZALKA BOOKS” —
  // dokleja go szablon z app/layout.tsx.
  seo?: {
    title?: string;
    description?: string;
    keywords?: string[];
  };
};

// Kategorie do filtrowania w katalogu — etykiety po polsku.
// Duży druk: „Zajrzyj do środka” pokazuje od razu pojedyncze duże strony —
// w rozkładówce strona jest o połowę węższa, a tu chodzi o wielkość cyfr i liter.
const LARGE_PRINT_SLUGS = new Set(['cala-babcia', 'tak-bylo-w-prl-u', 'weihnachts-wortsuchratsel']);
export function isLargePrint(book: Book): boolean {
  return book.series === 'sudoku-duzy-druk' || LARGE_PRINT_SLUGS.has(book.slug);
}

export const CATEGORY_LABELS: Record<BookCategory, string> = {
  wykreslanki: 'Wykreślanki',
  sudoku: 'Sudoku',
  labirynty: 'Labirynty',
  kolorowanki: 'Kolorowanki',
  'laczenie-kropek': 'Łączenie kropek',
  'nauka-jezykow': 'Nauka języków',
  'obrazki-logiczne': 'Obrazki logiczne',
  planery: 'Planery i dzienniki',
  pismo: 'Nauka pisma',
  inne: 'Łamigłówki',
};

// Kolejność języków (linki do katalogów w innych językach).
export const BOOK_LANGS: BookLang[] = ['pl', 'de', 'en'];

export const LANG_LABELS: Record<BookLang, string> = {
  pl: 'PL',
  de: 'DE',
  en: 'EN',
};

export const AGE_GROUPS = [
  '3–4 lata',
  '5–6 lat',
  '6–7 lat',
  '7–9 lat',
  '10+',
  '13+',
  'Dorośli',
] as const;

export const books: Book[] = [
  {
    slug: 'znajdz-slowko-poziom-latwy',
    publishedAt: '2026-07-11',
    author: 'Katarzyna Zalewska',
    title: 'Znajdź słówko!',
    cardTitle: 'Znajdź słówko! 5–6 lat',
    subtitle: 'Poziom najłatwiejszy',
    ageRange: '5–6 lat',
    category: 'wykreslanki',
    series: 'znajdz-slowko',
    audience: 'dzieci',
    lang: 'pl',
    description:
      'Pierwsza wykreślanka, która nie zniechęca. Duże litery, znajome słowa i tyle satysfakcji, ile potrzeba, żeby dziecko samo poprosiło o kolejną stronę. Świetny sposób, żeby oswoić literki, zanim zacznie się prawdziwa nauka czytania.',
    features: [
      '100 wykreślanek',
      'Nauka czytania przez zabawę',
      'Duże litery',
      'Tematy bliskie dzieciom (zwierzęta, rodzina, kolory)',
    ],
    coverImage: '/covers/znajdz-slowko-poziom-latwy.webp',
    amazonUrl: 'https://amzn.eu/d/0coMqTkj',
    featured: true,
    formatInches: '8,5 × 11 cala',
    pageCount: 112,
    isbn: '978-83-981441-2-4',
    sampleStart: 3,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/znajdz-slowko-poziom-latwy/${n}.webp`),
    seo: {
      title: 'Znajdź słówko! Wykreślanki dla dzieci 5–6 lat',
      description:
        '100 pierwszych wykreślanek dla dzieci 5–6 lat. Duże litery i znajome słowa – oswajanie literek przez zabawę, jeszcze przed nauką czytania. Zobacz przykładowe strony.',
    },
  },
  {
    slug: 'znajdz-slowko-poziom-latwy-6-7',
    publishedAt: '2026-07-08',
    author: 'Katarzyna Zalewska',
    title: 'Znajdź słówko!',
    cardTitle: 'Znajdź słówko! 6–7 lat',
    subtitle: 'Poziom łatwy',
    detailSubtitle: '100 wykreślanek dla dzieci 6–7 lat · Poziom łatwy',
    ageRange: '6–7 lat',
    category: 'wykreslanki',
    series: 'znajdz-slowko',
    audience: 'dzieci',
    lang: 'pl',
    description:
      'Pierwsze wykreślanki, które dziecko rozwiąże samo. Słowa ukryte są tak, jak czytamy: od lewej do prawej i z góry na dół, a tylko jeden wyraz na planszy biegnie po skosie w dół. Szukanie wyrazów staje się więc naturalnym treningiem czytania, a nie źródłem frustracji.',
    features: [
      '100 plansz, na każdej 7 słów do znalezienia',
      'Proste, znajome wyrazy i tematy lubiane przez dzieci',
      'Duża czcionka',
      'Rozwiązania na końcu książki',
      'Duży format zbliżony do A4, 112 stron, miękka oprawa',
    ],
    coverImage: '/covers/znajdz-slowko-poziom-latwy-6-7.webp',
    amazonUrl: 'https://amzn.eu/d/07BBUa1X',
    featured: true,
    formatInches: '8,5 × 11 cala',
    pageCount: 112,
    isbn: '978-83-981441-0-0',
    sampleStart: 3,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/znajdz-slowko-poziom-latwy-6-7/${n}.webp`),
    forWhom: {
      paragraphs: [
        'Dla dzieci, które znają już litery i zaczynają składać je w słowa – w zerówce, na wakacjach przed szkołą albo w pierwszej klasie.',
        'Jeśli dziecko dopiero poznaje alfabet, zacznij od poziomu najłatwiejszego (5–6 lat). Jeśli wykreślanki idą mu gładko, sięgnij po poziom średni (7–9 lat).',
      ],
      easier: 'znajdz-slowko-poziom-latwy',
      harder: 'znajdz-slowko-poziom-sredni-7-9',
    },
    seo: {
      title: 'Znajdź słówko! Wykreślanki dla dzieci 6–7 lat',
      description:
        '100 wykreślanek dla dzieci 6–7 lat. Proste słowa, tylko jedno na planszy po skosie – trening czytania bez frustracji. Z rozwiązaniami. Zobacz przykładowe strony.',
      keywords: [
        'wykreślanki dla dzieci',
        'nauka czytania',
        'łamigłówki dla 6 latka',
        'zerówka',
        'klasa 1',
      ],
    },
  },
  {
    slug: 'znajdz-slowko-poziom-sredni-7-9',
    publishedAt: '2026-07-08',
    author: 'Katarzyna Zalewska',
    title: 'Znajdź słówko!',
    cardTitle: 'Znajdź słówko! 7–9 lat',
    subtitle: 'Poziom średni',
    ageRange: '7–9 lat',
    category: 'wykreslanki',
    series: 'znajdz-slowko',
    audience: 'dzieci',
    lang: 'pl',
    description:
      'Dłuższe i trudniejsze słowa dla dziecka, które już czyta płynnie i szuka prawdziwego wyzwania. Więcej liter do przeszukania, więcej satysfakcji, gdy słówko w końcu się znajdzie.',
    features: [
      '100 wykreślanek',
      'Dłuższe i trudniejsze słowa',
      'Rozwija koncentrację i spostrzegawczość',
      'Tematy bliskie dzieciom (zwierzęta, rodzina, kolory)',
    ],
    coverImage: '/covers/znajdz-slowko-poziom-sredni-7-9.webp',
    amazonUrl: 'https://amzn.eu/d/0dJNgtH1',
    featured: true,
    formatInches: '8,5 × 11 cala',
    pageCount: 116,
    isbn: '978-83-981441-1-7',
    sampleStart: 3,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/znajdz-slowko-poziom-sredni-7-9/${n}.webp`),
    seo: {
      title: 'Znajdź słówko! Wykreślanki dla dzieci 7–9 lat',
      description:
        '100 wykreślanek dla dzieci 7–9 lat, które czytają już płynnie. Dłuższe słowa i większe plansze – trening koncentracji i spostrzegawczości. Zobacz przykładowe strony.',
    },
  },
  {
    slug: 'znajdz-slowko-poziom-trudny-10',
    publishedAt: '2026-07-09',
    author: 'Katarzyna Zalewska',
    title: 'Znajdź słówko!',
    cardTitle: 'Znajdź słówko! 10+',
    subtitle: 'Poziom trudny',
    ageRange: '10+',
    category: 'wykreslanki',
    series: 'znajdz-slowko',
    audience: 'dzieci',
    lang: 'pl',
    description:
      'Prawdziwe wyzwanie dla wprawnych czytelników — długie słowa, gęsta plansza i satysfakcja, która przychodzi dopiero po chwili skupienia. Dla dzieci, które lubią się mierzyć z trudniejszym zadaniem.',
    features: [
      '100 wykreślanek',
      'Długie, wymagające słowa',
      'Rozwija koncentrację i cierpliwość',
      'Tematy bliskie dzieciom (zwierzęta, rodzina, kolory)',
    ],
    coverImage: '/covers/znajdz-slowko-poziom-trudny-10.webp',
    amazonUrl: 'https://amzn.eu/d/07eXC8JG',
    featured: true,
    formatInches: '8,5 × 11 cala',
    pageCount: 116,
    isbn: '978-83-981441-3-1',
    sampleStart: 3,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/znajdz-slowko-poziom-trudny-10/${n}.webp`),
    seo: {
      title: 'Znajdź słówko! Trudne wykreślanki dla dzieci 10+',
      description:
        '100 trudnych wykreślanek dla dzieci od 10 lat. Długie słowa i gęste plansze – wyzwanie dla wprawnych czytelników, które uczy skupienia. Zobacz przykładowe strony.',
    },
  },
  {
    slug: 'znajdz-slowko-poziom-ekspert-13',
    publishedAt: '2026-07-10',
    author: 'Katarzyna Zalewska',
    title: 'Znajdź słówko!',
    cardTitle: 'Znajdź słówko! 13+',
    subtitle: 'Poziom ekspert',
    ageRange: '13+',
    category: 'wykreslanki',
    series: 'znajdz-slowko',
    audience: 'dzieci',
    lang: 'pl',
    description:
      'Najtrudniejszy poziom w serii — gęste plansze, długie słowa i zadania, przy których trzeba się naprawdę skupić. Dla nastolatków i wszystkich, którzy szukają wykreślanki stawiającej prawdziwy opór.',
    features: [
      '100 wykreślanek',
      'Najwyższy poziom trudności w serii',
      'Gęste plansze i długie słowa',
      'Trening koncentracji i cierpliwości',
    ],
    coverImage: '/covers/znajdz-slowko-poziom-ekspert-13.webp',
    amazonUrl: 'https://amzn.eu/d/07es8Itl',
    featured: false,
    formatInches: '8,5 × 11 cala',
    pageCount: 120,
    isbn: '978-83-981441-4-8',
    sampleStart: 3,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/znajdz-slowko-poziom-ekspert-13/${n}.webp`),
    seo: {
      title: 'Znajdź słówko! Wykreślanki dla nastolatków 13+',
      description:
        '100 najtrudniejszych wykreślanek w serii – dla nastolatków i dorosłych. Gęste plansze, długie słowa i prawdziwy trening koncentracji. Zobacz przykładowe strony.',
    },
  },
  {
    slug: 'znajdz-slowko-swieta',
    publishedAt: '2026-10-21',
    author: 'Katarzyna Zalewska',
    title: 'Znajdź słówko! Święta',
    subtitle: '40 świątecznych wykreślanek, 6–9 lat',
    detailSubtitle: '40 świątecznych wykreślanek dla dzieci w wieku 6–9 lat, z ciekawostkami o Bożym Narodzeniu',
    ageRange: '6–9 lat',
    category: 'wykreslanki',
    series: 'znajdz-slowko',
    audience: 'dzieci',
    lang: 'pl',
    description:
      'Czterdzieści zagadek ze słowami, które pachną piernikiem i choinką. W każdej planszy ukryło się 9 świątecznych wyrazów: od kolęd i wigilijnych potraw po Mikołaja i jego renifery. Co czwarta plansza ma kształt serca, gwiazdy albo kuli, a między zagadkami czekają strony z ciekawostkami — na przykład o tym, dlaczego płatek śniegu ma sześć ramion. Dobry pomysł na prezent pod choinkę i na spokojne popołudnie w czasie ferii.',
    features: [
      '40 świątecznych wykreślanek, każda na osobnej stronie',
      'Co czwarta plansza w kształcie serca, gwiazdy albo kuli',
      'Strony z ciekawostkami o zimie i Bożym Narodzeniu',
      'Duże litery na liście słów i rozwiązania na końcu książki',
    ],
    coverImage: '/covers/znajdz-slowko-swieta.webp',
    amazonUrl: 'https://www.amazon.pl/dp/8398390115',
    featured: false,
    formatInches: '8,5 × 11 cala',
    pageCount: 64,
    isbn: '978-83-983901-1-8',
    sampleStart: 3,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/znajdz-slowko-swieta/${n}.webp`),
    seo: {
      title: 'Znajdź słówko! Święta – wykreślanki dla dzieci 6–9 lat',
      description:
        '40 świątecznych wykreślanek dla dzieci 6–9 lat: kolędy, wigilijne potrawy, Mikołaj i renifery. Plansze w kształcie serca, gwiazdy i kuli, ciekawostki i rozwiązania.',
    },
  },
  {
    slug: 'moje-pierwsze-sudoku',
    publishedAt: '2026-11-09',
    author: 'Kasia Zalewska',
    title: 'Moje pierwsze sudoku',
    subtitle: '52 łamigłówki 4×4, 6×6 i 9×9, 5–8 lat',
    detailSubtitle: 'Pomóż kapibarze Kasi poukładać cyferki! Sudoku dla dzieci 5–8 lat: 52 łamigłówki 4×4, 6×6 i 9×9',
    ageRange: '5–8 lat',
    category: 'sudoku',
    series: 'klub-madrych-kapibar',
    audience: 'dzieci',
    lang: 'pl',
    description:
      'Kapibara Kasia uwielbia swoje plansze z cyferkami. Każda cyferka ma na nich swoje miejsce: w każdym rzędzie, kolumnie i bloku jest tylko raz. Aż pewnego ranka cyferki pouciekały, a na planszach zostały puste pola. Z tą kolorową książką dziecko uczy się sudoku od zera, krok po kroku, i rośnie razem z nią: od małych plansz 4×4, przez 6×6, aż do prawdziwego sudoku 9×9. Sudoku ćwiczy logiczne myślenie, koncentrację i cierpliwość, a duże, przejrzyste plansze i ciepła historia sprawiają, że to po prostu dobra zabawa.',
    features: [
      '52 łamigłówki na trzech rozmiarach plansz: 4×4, 6×6 i 9×9',
      'Zasady wyjaśnione na obrazkach, pierwsza plansza rozwiązywana razem z Kasią',
      'Łagodny start przy każdej nowej planszy i podpowiedzi Kasi między zadaniami',
      'Kolorowe wnętrze, odznaka Mistrza Sudoku i rozwiązania z numerem strony zadania',
    ],
    coverImage: '/covers/moje-pierwsze-sudoku.webp',
    coverAspect: '850/1203', // 145×205 mm: ramka 3:4 ucinała górę i dół
    amazonUrl: 'https://www.amazon.pl/dp/8398390174',
    featured: false,
    formatInches: '5,71 × 8,07 cala',
    pageCount: 72,
    isbn: '978-83-983901-7-0',
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/moje-pierwsze-sudoku/${n}.webp`),
    seo: {
      title: 'Moje pierwsze sudoku – sudoku dla dzieci 5–8 lat',
      description:
        'Kolorowe sudoku dla dzieci 5–8 lat: 52 łamigłówki 4×4, 6×6 i 9×9 z kapibarą Kasią. Zasady na obrazkach, łagodny start, odznaka Mistrza Sudoku i rozwiązania.',
      keywords: ['sudoku dla dzieci', 'sudoku dla dzieci 5 lat', 'sudoku 4x4', 'łamigłówki dla przedszkolaka', 'zagadki logiczne dla dzieci'],
    },
  },
  {
    slug: 'tak-bylo-w-prl-u',
    publishedAt: '2026-12-14',
    author: 'Katarzyna Zalewska',
    title: 'Tak było w PRL-u!',
    subtitle: '60 wykreślanek dużym drukiem',
    detailSubtitle: '60 wykreślanek z ciekawostkami. Przywołaj wspomnienia minionej epoki',
    ageRange: 'Dorośli',
    category: 'wykreslanki',
    series: 'wykreslanki-tematyczne',
    audience: 'duzy-druk',
    lang: 'pl',
    isbn: '978-83-984524-6-5',
    description:
      'Maluch, trzepak i oranżada, kolejki, wczasy pod gruszą i niedzielny Teleranek. Pakiet wspomnień dla każdego, kto pamięta tamte czasy. 60 wykreślanek dużym drukiem o codzienności w PRL-u: meblościanka i kredens, słodycze z dzieciństwa, kolonie i podwórko, Frania i prodiż, bar mleczny, imieniny u cioci, na stacji CPN, pierwsze komputery i muzyka młodości. Każda plansza to jeden temat i 12 słów do znalezienia, słowa biegną tylko poziomo, pionowo i po skosie w dół. Między planszami czekają 32 ciekawostki „Czy wiesz, że…”. Prezent dla rodziców i dziadków na urodziny, imieniny, Dzień Babci i Dziadka albo pod choinkę.',
    features: [
      '60 wykreślanek dużym drukiem, 720 słów do znalezienia',
      '32 ciekawostki z rysunkami o życiu w PRL-u',
      'Słowa tylko poziomo, pionowo i po skosie w dół, bez pisanych wspak',
      'Lista słów z kratkami, rozwiązania i dyplom Przodownika Wykreślania',
    ],
    coverImage: '/covers/tak-bylo-w-prl-u.webp',
    coverAspect: '850/1203', // 145×205 mm: ramka 3:4 ucinała górę i dół
    amazonUrl: 'https://www.amazon.pl/dp/8398452463',
    featured: true,
    formatInches: '5,71 × 8,07 cala',
    pageCount: 108,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/tak-bylo-w-prl-u/${n}.webp`),
    seo: {
      title: 'Tak było w PRL-u! – wykreślanki dużym drukiem dla seniorów',
      description:
        '60 wykreślanek dużym drukiem o codzienności w PRL-u, 720 słów, 32 ciekawostki i dyplom Przodownika Wykreślania. Prezent dla rodziców i dziadków.',
      keywords: ['wykreślanki PRL', 'prezent dla seniora', 'wykreślanki duży druk', 'prezent dla dziadków', 'łamigłówki dla seniorów'],
    },
  },
  {
    slug: 'wielki-polow',
    bestseller: 4,
    publishedAt: '2026-11-23',
    author: 'Katarzyna Zalewska',
    title: 'Wielki połów',
    subtitle: '50 wykreślanek dla wędkarza',
    ageRange: 'Dorośli',
    category: 'wykreslanki',
    series: 'wykreslanki-tematyczne',
    audience: 'dorosli',
    lang: 'pl',
    description:
      'Dla każdego, kto ma więcej sprzętu niż talentu. Ta książka tego nie zmieni, ale ryb też nie spłoszy! To 50 wykreślanek o wszystkim, co wędkarz kocha: rybach, sprzęcie i łowiskach. W każdej planszy czeka 16 słów, a między planszami 38 ciekawostek „Czy wiesz, że…” o rybach i historii wędkarstwa. Na końcu rozwiązania i dyplom Mistrza Wielkiego Połowu. Prezent dla taty, dziadka i kolegi znad wody.',
    features: [
      '50 wykreślanek 15 × 15, 800 słów do znalezienia',
      '38 ciekawostek „Czy wiesz, że…”',
      'Duże kratki i lista słów z polem do odhaczenia',
      'Rozwiązania i dyplom Mistrza Wielkiego Połowu',
    ],
    coverImage: '/covers/wielki-polow.webp',
    coverAspect: '850/1202', // 145×205 mm: ramka 3:4 ucinała górę i dół
    amazonUrl: 'https://www.amazon.pl/dp/8398452412',
    featured: false,
    formatInches: '5,71 × 8,07 cala',
    pageCount: 104,
    isbn: '978-83-984524-1-0',
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/wielki-polow/${n}.webp`),
    seo: {
      title: 'Wielki połów – 50 wykreślanek, prezent dla wędkarza',
      description:
        '50 wykreślanek o rybach, sprzęcie i łowiskach, 800 słów, 38 ciekawostek i dyplom Mistrza Wielkiego Połowu. Prezent dla wędkarza na Mikołajki i pod choinkę.',
      keywords: ['prezent dla wędkarza', 'wykreślanki dla wędkarza', 'krzyżówki dla wędkarza', 'łamigłówki dla dorosłych', 'prezent dla taty'],
    },
  },
  {
    slug: 'cala-babcia',
    publishedAt: '2026-12-06',
    author: 'Katarzyna Zalewska',
    title: 'Cała babcia',
    subtitle: '50 wykreślanek dużym drukiem',
    ageRange: 'Dorośli',
    category: 'wykreslanki',
    series: 'wykreslanki-tematyczne',
    audience: 'duzy-druk',
    lang: 'pl',
    isbn: '978-83-984524-5-8',
    description:
      'Pierogi, swetry na drutach, bajki na dobranoc — i cierpliwość dla całej rodziny. Ta książka jest dla tej, która zawsze ma czas. 50 wykreślanek dużym drukiem o wszystkim, co kojarzy się z babcią: kuchnia i niedzielny obiad, przetwory w spiżarni, robótki, działka i kwiaty na parapecie, stary kredens i album ze zdjęciami, wnuki, święta, wspomnienia z młodości. Każda plansza to jeden temat i 12 słów do znalezienia, a między planszami czeka 41 ciekawostek „Czy wiesz, że…”. Ciepły prezent na Dzień Babci, imieniny, urodziny albo pod choinkę.',
    features: [
      '50 wykreślanek dużym drukiem, 600 słów do znalezienia',
      '41 ciekawostek o kuchni, domu, ogrodzie i dawnych zwyczajach',
      'Lista słów z kratkami do odhaczania pod każdą planszą',
      'Strona z dedykacją, rozwiązania i dyplom Najlepszej Babci na Świecie',
    ],
    coverImage: '/covers/cala-babcia.webp',
    coverAspect: '850/1203', // 145×205 mm: ramka 3:4 ucinała górę i dół
    amazonUrl: 'https://www.amazon.pl/dp/8398452455',
    featured: false,
    formatInches: '5,71 × 8,07 cala',
    pageCount: 106,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/cala-babcia/${n}.webp`),
    seo: {
      title: 'Cała babcia – wykreślanki dużym drukiem dla babci',
      description:
        '50 wykreślanek dużym drukiem o kuchni, robótkach, ogródku i wnukach, 600 słów, 41 ciekawostek i dyplom Najlepszej Babci na Świecie. Prezent na Dzień Babci.',
      keywords: ['prezent dla babci', 'wykreślanki dla seniorów', 'wykreślanki duży druk', 'prezent na Dzień Babci', 'łamigłówki dla babci'],
    },
  },
  {
    slug: 'zdobywca-szczytow',
    publishedAt: '2026-07-24',
    author: 'Katarzyna Zalewska',
    title: 'Zdobywca Szczytów',
    subtitle: '75 wykreślanek z nazwami szczytów odznak turystycznych Polski i okolic',
    ageRange: 'Dorośli',
    category: 'wykreslanki',
    series: 'wykreslanki-tematyczne',
    audience: 'dorosli',
    lang: 'pl',
    description:
      'Korona Gór Polski, Diadem Polskich Gór, Korona Beskidu Żywieckiego, Korona Gór Stołowych — w Polsce nie brakuje górskich wyzwań. A co, gdyby tym razem zdobywać szczyty z ołówkiem w dłoni? To 75 wykreślanek pełnych nazw szczytów związanych z polskimi odznakami turystycznymi, a w każdej czeka nowy zestaw nazw do odnalezienia. Dla tych, którzy kochają góry, zdobywają odznaki i planują kolejne wyprawy — i świetny prezent dla każdego miłośnika gór.',
    features: [
      '75 wykreślanek z nazwami szczytów górskich odznak',
      'Ponad 1500 nazw do znalezienia',
      'Rozwiązania na końcu książki',
      'Dla miłośników gór i zdobywców odznak turystycznych',
    ],
    coverImage: '/covers/zdobywca-szczytow.webp',
    amazonUrl: 'https://amzn.eu/d/03CTNBDE',
    featured: false,
    formatInches: '8,5 × 11 cala',
    pageCount: 100,
    isbn: '978-83-981441-7-9',
    sampleStart: 3,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/zdobywca-szczytow/${n}.webp`),
    seo: {
      title: 'Zdobywca Szczytów – wykreślanki o polskich górach',
      description:
        '75 wykreślanek z nazwami szczytów z Korony Gór Polski, Diademu i innych odznak turystycznych. Ponad 1500 nazw. Prezent dla miłośnika gór.',
    },
  },
  {
    slug: 'weihnachts-wortsuchratsel',
    publishedAt: '2026-10-26',
    author: 'Kasia Zalewska',
    title: 'Weihnachts-Wortsuchrätsel',
    subtitle: '80 Rätsel im Großdruck, mit Lösungen',
    ageRange: 'Dorośli',
    category: 'wykreslanki',
    series: 'wykreslanki-tematyczne',
    audience: 'duzy-druk',
    lang: 'de',
    description:
      'Gemütliche Rätselstunden im Advent – in großer, gut lesbarer Schrift. 80 weihnachtliche Wortsuchrätsel für ruhige Stunden bei Kerzenschein und Plätzchenduft. Ein Rätsel pro Seite mit je 10 gesuchten Wörtern, die Buchstaben sind groß und kräftig gedruckt, die Wortliste steht deutlich unter jedem Rätsel. 20 Themen von der Adventszeit über den Weihnachtsmarkt bis zur Weihnachtspost. Die Wörter verlaufen nur waagerecht, senkrecht oder diagonal – niemals rückwärts. Ein schönes Geschenk für Oma und Opa, für die Eltern oder zum Nikolaus.',
    features: [
      '80 Wortsuchrätsel im Großdruck, ein Rätsel pro Seite',
      '20 weihnachtliche Themen, je 10 Wörter pro Rätsel',
      'Nur drei Richtungen, niemals rückwärts',
      'Alle Lösungen am Ende des Buches',
    ],
    coverImage: '/covers/weihnachts-wortsuchratsel.webp',
    amazonUrl: 'https://www.amazon.de/dp/8398390166',
    featured: false,
    formatInches: '8,5 × 11 Zoll',
    pageCount: 104,
    isbn: '978-83-983901-6-3',
    sampleStart: 3,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/weihnachts-wortsuchratsel/${n}.webp`),
    seo: {
      title: 'Weihnachts-Wortsuchrätsel – 80 Rätsel im Großdruck',
      description:
        '80 weihnachtliche Wortsuchrätsel in großer Schrift, 20 Themen, nur drei Richtungen, alle Lösungen. Ein Geschenk für Oma und Opa zum Advent.',
    },
  },
  {
    slug: 'sudoku-duzym-drukiem-100',
    bestseller: 2,
    publishedAt: '2026-08-28',
    author: 'Kasia Zalewska',
    title: 'Sudoku dużym drukiem',
    cardTitle: 'Sudoku dużym drukiem – łatwe i średnie',
    subtitle: '120 łamigłówek, poziom łatwy–średni',
    ageRange: 'Dorośli',
    category: 'sudoku',
    series: 'sudoku-duzy-druk',
    audience: 'duzy-druk',
    lang: 'pl',
    edition: 'sudoku-100',
    description:
      '120 łamigłówek sudoku wydrukowanych naprawdę dużą czcionką. Dwie zagadki na stronę, wyraźne kratki i mnóstwo miejsca na notatki. Ta książka powstała z myślą o osobach, które lubią codzienną porcję logicznego myślenia, ale mają dość drobnego druku w klasycznych wydaniach — tu możesz skupić się na zadaniu, nie nadwyrężając oczu. Rozwiązywanie sudoku to spokojne ćwiczenie koncentracji i pamięci, świetna alternatywa dla telewizora czy telefonu. Idealny prezent dla mamy, taty, babci lub dziadka — na urodziny, święta albo bez okazji.',
    features: [
      '120 unikalnych sudoku (poziom łatwy i średni)',
      'Powiększona czcionka i duże kratki — wygodne przy słabszym wzroku',
      'Krótka instrukcja dla początkujących',
      'Komplet rozwiązań na końcu książki',
    ],
    coverImage: '/covers/sudoku-duzym-drukiem-100.webp',
    amazonUrl: 'https://amzn.eu/d/01Wm4XgX',
    isbn: '978-83-981441-9-3',
    featured: false,
    formatInches: '8,5 × 11 cala',
    pageCount: 96,
    sampleStart: 4,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/sudoku-duzym-drukiem-100/${n}.webp`),
    seo: {
      title: 'Sudoku dużym drukiem – 120 łamigłówek dla seniorów',
      description:
        '120 sudoku dużą czcionką, poziom łatwy i średni. Wyraźne kratki, instrukcja dla początkujących i rozwiązania. Prezent dla babci, dziadka lub rodzica.',
    },
  },
  {
    slug: 'sudoku-300-zagadek-200',
    bestseller: 1,
    publishedAt: '2026-09-13',
    author: 'Kasia Zalewska',
    title: 'Sudoku',
    subtitle: '300 łamigłówek od łatwych do bardzo trudnych',
    ageRange: 'Dorośli',
    category: 'sudoku',
    series: 'lamiglowki-logiczne',
    audience: 'dorosli',
    lang: 'pl',
    edition: 'sudoku-200',
    description:
      'Jedna plansza, dziewięć cyfr i chwila tylko dla siebie. W tym tomie jest 300 klasycznych sudoku ułożonych od najłatwiejszego do najtrudniejszego: 60 łatwych, 90 średnich, 90 trudnych i 60 bardzo trudnych. Poziomy odpowiadają tym z popularnych serwisów z sudoku, więc łatwe są naprawdę łatwe, a bardzo trudne dają wprawnym graczom prawdziwe wyzwanie. Wstęp pokazuje metody w tej kolejności, w jakiej zaczynają być potrzebne: najpierw dwie podstawowe, potem wykluczenia i kandydaci, na końcu pary, trójki i X-Wing. Świetnie sprawdza się w podróży, przy porannej kawie albo wieczorem zamiast ekranu. Dobry pomysł na prezent dla kogoś, kto lubi łamigłówki, i dla siebie.',
    features: [
      '300 sudoku w czterech poziomach: 60 łatwych, 90 średnich, 90 trudnych i 60 bardzo trudnych',
      'Wstęp z metodami od podstaw po pary, trójki i X-Wing',
      'Cztery plansze na stronę, poziom podany nad każdą',
      'Komplet rozwiązań na końcu książki',
    ],
    coverImage: '/covers/sudoku-300-zagadek-200.webp',
    amazonUrl: 'https://amzn.eu/d/08vEb3Mk',
    isbn: '978-83-982993-1-2',
    featured: true,
    formatInches: '8,5 × 11 cala',
    pageCount: 132,
    sampleStart: 3,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/sudoku-300-zagadek-200/${n}.webp`),
    seo: {
      title: 'Sudoku – 300 łamigłówek od łatwych do bardzo trudnych',
      description:
        '300 klasycznych sudoku w czterech poziomach, od łatwego po bardzo trudny. Wstęp z metodami od podstaw po pary, trójki i X-Wing. Komplet rozwiązań na końcu.',
    },
  },
  {
    slug: 'sudoku-duzym-drukiem-101',
    bestseller: 5,
    publishedAt: '2026-09-19',
    author: 'Kasia Zalewska',
    title: 'Sudoku dużym drukiem',
    cardTitle: 'Sudoku dużym drukiem – trudne',
    subtitle: '120 łamigłówek, poziom trudny i bardzo trudny',
    ageRange: 'Dorośli',
    category: 'sudoku',
    series: 'sudoku-duzy-druk',
    audience: 'duzy-druk',
    lang: 'pl',
    edition: 'sudoku-101',
    description:
      '120 wymagających sudoku wydrukowanych naprawdę dużą czcionką. Dwie zagadki na stronę, wyraźne kratki i mnóstwo miejsca na notatki. Ten zbiór zaczyna się tam, gdzie inne się kończą — nie ma w nim ani jednej planszy dla początkującego, tylko 60 zagadek trudnych i 60 bardzo trudnych. Wstęp objaśnia zaawansowane metody, które przydadzą się po drodze: pary, X-Wing, Swordfish i XY-Wing.',
    features: [
      '120 unikalnych sudoku (poziom trudny i bardzo trudny)',
      'Powiększona czcionka i duże kratki — dwie zagadki na stronę',
      'Wstęp z zaawansowanymi metodami: pary, X-Wing, Swordfish, XY-Wing',
      'Komplet rozwiązań na końcu książki',
    ],
    coverImage: '/covers/sudoku-duzym-drukiem-101.webp',
    amazonUrl: 'https://www.amazon.pl/dp/8398299339',
    featured: false,
    formatInches: '8,5 × 11 cala',
    pageCount: 100,
    isbn: '978-83-982993-3-6',
    sampleStart: 4,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/sudoku-duzym-drukiem-101/${n}.webp`),
    seo: {
      title: 'Sudoku dużym drukiem – 120 trudnych łamigłówek',
      description:
        '120 trudnych i bardzo trudnych sudoku dużą czcionką. Dwie zagadki na stronę, wstęp z metodami zaawansowanymi (X-Wing, Swordfish, XY-Wing) i pełne rozwiązania.',
    },
  },
  {
    slug: 'sudoku-duzym-drukiem-102',
    publishedAt: '2026-09-27',
    author: 'Kasia Zalewska',
    title: 'Sudoku dużym drukiem',
    cardTitle: 'Sudoku dużym drukiem – dla początkujących',
    subtitle: '150 łamigłówek dla początkujących, rozgrzewka i poziom łatwy',
    ageRange: 'Dorośli',
    category: 'sudoku',
    series: 'sudoku-duzy-druk',
    audience: 'duzy-druk',
    lang: 'pl',
    edition: 'sudoku-102',
    description:
      '150 sudoku dla początkujących, wydrukowanych naprawdę dużą czcionką. Dwie zagadki na stronę, wyraźne kratki i mnóstwo miejsca na notatki. Łagodny start: najpierw rozgrzewka, przy której wystarczy uważne patrzenie, potem poziom łatwy. Wstęp krok po kroku pokazuje dwie proste metody i podpowiada, co zrobić, gdy utkniesz — dobra pierwsza książka z sudoku i spokojny codzienny nawyk dla umysłu.',
    features: [
      '150 unikalnych sudoku (rozgrzewka i poziom łatwy)',
      'Powiększona czcionka i duże kratki — dwie zagadki na stronę',
      'Poradnik krok po kroku dla początkujących',
      'Komplet rozwiązań na końcu książki',
    ],
    coverImage: '/covers/sudoku-duzym-drukiem-102.webp',
    amazonUrl: 'https://www.amazon.pl/dp/8398299355',
    featured: false,
    formatInches: '8,5 × 11 cala',
    pageCount: 122,
    isbn: '978-83-982993-5-0',
    sampleStart: 3,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/sudoku-duzym-drukiem-102/${n}.webp`),
    seo: {
      title: 'Sudoku dużym drukiem dla początkujących – 150 zagadek',
      description:
        '150 łatwych sudoku dla początkujących dużą czcionką. Dwie zagadki na stronę, poradnik krok po kroku i pełne rozwiązania. Spokojny pierwszy zbiór sudoku.',
    },
  },
  {
    slug: 'killer-sudoku-400',
    publishedAt: '2026-10-10',
    author: 'Kasia Zalewska',
    title: 'Killer Sudoku',
    subtitle: '150 łatwych zagadek dla początkujących',
    ageRange: 'Dorośli',
    category: 'sudoku',
    series: 'lamiglowki-logiczne',
    audience: 'dorosli',
    lang: 'pl',
    edition: 'killer-sudoku-400',
    description:
      'Lubisz sudoku i masz ochotę spróbować czegoś nowego? Killer Sudoku łączy klasyczne zasady z odrobiną prostej arytmetyki: oprócz wypełniania wierszy, kolumn i bloków cyframi od 1 do 9 trzeba pilnować, by cyfry w każdej klatce sumowały się do podanej liczby. 150 zagadek ułożonych od najłatwiejszej do najtrudniejszej, z cyframi startowymi na dobry początek — świetny trening logiki i liczenia w pamięci, bez frustracji.',
    features: [
      '150 zagadek dla początkujących, od najłatwiejszej do najtrudniejszej',
      'Poradnik na start: zasady, trzy podstawowe techniki i reguła 45',
      'Tabele rozkładów sum dla klatek dwu-, trzy- i czteropolowych',
      'Pełne rozwiązania na końcu książki',
    ],
    coverImage: '/covers/killer-sudoku-400.webp',
    amazonUrl: 'https://www.amazon.pl/dp/8398299371',
    featured: false,
    formatInches: '8,5 × 11 cala',
    pageCount: 110,
    isbn: '978-83-982993-7-4',
    sampleStart: 4,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/killer-sudoku-400/${n}.webp`),
    seo: {
      title: 'Killer Sudoku – 150 łatwych zagadek dla początkujących',
      description:
        '150 łatwych zagadek Killer Sudoku z cyframi startowymi. Poradnik z regułą 45, tabele sum klatek i pełne rozwiązania. Dobry start w nowej łamigłówce.',
    },
  },
  {
    slug: 'sudoku-mini-600',
    publishedAt: '2026-11-12',
    author: 'Kasia Zalewska',
    title: 'Sudoku mini',
    cardTitle: 'Sudoku mini – kieszonkowe',
    subtitle: '120 łatwych zagadek w poręcznym formacie',
    ageRange: 'Dorośli',
    category: 'sudoku',
    series: 'lamiglowki-logiczne',
    audience: 'dorosli',
    lang: 'pl',
    description:
      'Sudoku, które zmieści się w kieszeni. 120 łatwych zagadek w poręcznym formacie, każda na osobnej stronie, z dużą, wyraźną planszą – w sam raz do pociągu, poczekalni albo na kanapę. Zagadki rosną od najłatwiejszej do najtrudniejszej, a krótki wstęp pokazuje dwie proste metody. Każda zagadka ma jedno rozwiązanie i da się ją rozwiązać samą logiką.',
    features: [
      '120 łatwych sudoku, od najłatwiejszej do najtrudniejszej',
      'Jedna duża plansza na stronę, pola na czas i datę',
      'Poręczny format 145 × 205 mm',
      'Komplet rozwiązań na końcu książki',
    ],
    coverImage: '/covers/sudoku-mini-600.webp',
    coverAspect: '850/1202', // 145×205 mm: ramka 3:4 ucinała górę i dół
    amazonUrl: 'https://www.amazon.pl/dp/8398390182',
    featured: false,
    formatInches: '5,71 × 8,07 cala',
    pageCount: 146,
    isbn: '978-83-983901-8-7',
    sampleStart: 2,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/sudoku-mini-600/${n}.webp`),
    seo: {
      title: 'Sudoku mini – 120 łatwych zagadek w kieszonkowym formacie',
      description:
        '120 łatwych sudoku w poręcznym formacie 145 × 205 mm. Jedna duża plansza na stronę, dwie metody na start i komplet rozwiązań. Sudoku do pociągu i poczekalni.',
      keywords: ['sudoku kieszonkowe', 'sudoku mini', 'sudoku łatwe', 'sudoku dla początkujących', 'sudoku w podróży'],
    },
  },
  {
    slug: 'nonogramy-zakodowane-obrazki-1',
    bestseller: 3,
    publishedAt: '2026-11-17',
    author: 'Kasia Zalewska',
    title: 'Nonogramy. Zakodowane obrazki',
    cardTitle: 'Nonogramy. Zakodowane obrazki – tom 1',
    subtitle: '100 zagadek logicznych na dobry początek',
    detailSubtitle: 'Tom 1 · Łatwe · 100 obrazków logicznych na dobry początek, z rozwiązaniami',
    ageRange: 'Dorośli',
    category: 'obrazki-logiczne',
    series: 'nonogramy',
    audience: 'dorosli',
    lang: 'pl',
    description:
      'W tych liczbach ukryto 100 obrazków. Nonogram, zwany też obrazkiem logicznym, to łamigłówka, w której liczby przy wierszach i kolumnach mówią, które kratki zamalować. Kratka po kratce z pustej siatki wyłania się rysunek: kot, rakieta, zamek, rekin. Wszystkie zagadki są łatwe, więc poradzi sobie z nimi także ktoś, kto nigdy wcześniej nie rozwiązywał nonogramów, a wprawionym dadzą przyjemny relaks na wieczór, podróż albo przerwę przy kawie.',
    features: [
      '100 obrazków logicznych na poziomie łatwym',
      'Trzy rozmiary siatek: 10×10, 15×15 i 20×20',
      'Jedna zagadka na stronę, pola na czas i datę',
      'Zasady, pierwsze sposoby i przykład krok po kroku',
      'Rozwiązania na końcu, każde podpisane nazwą obrazka',
    ],
    coverImage: '/covers/nonogramy-zakodowane-obrazki-1.webp',
    coverAspect: '850/1202', // 145×205 mm: ramka 3:4 ucinała górę i dół
    amazonUrl: 'https://www.amazon.pl/dp/8398390190',
    featured: false,
    formatInches: '5,71 × 8,07 cala',
    pageCount: 124,
    isbn: '978-83-983901-9-4',
    sampleStart: 4,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/nonogramy-zakodowane-obrazki-1/${n}.webp`),
    seo: {
      title: 'Nonogramy. Zakodowane obrazki – 100 obrazków logicznych',
      description:
        '100 łatwych nonogramów (obrazków logicznych) w poręcznym formacie 145 × 205 mm: siatki 10×10, 15×15 i 20×20, zasady, przykład krok po kroku i rozwiązania.',
      keywords: ['nonogramy', 'obrazki logiczne', 'nonogramy dla początkujących', 'łamigłówki logiczne', 'japońskie łamigłówki'],
    },
  },
  {
    slug: 'meine-ersten-wortsuchratsel-stufe-1',
    publishedAt: '2026-07-22',
    author: 'Lotte Fuchs',
    title: 'Meine ersten Wortsuchrätsel',
    cardTitle: 'Meine ersten Wortsuchrätsel – Stufe 1',
    subtitle: 'Stufe 1: 5–6 Jahre',
    ageRange: '5–6 lat',
    category: 'wykreslanki',
    series: 'meine-ersten-wortsuchratsel',
    audience: 'dzieci',
    lang: 'de',
    description:
      'Das erste Wortsuchrätsel, das nicht entmutigt. Große Buchstaben, vertraute Wörter und genau so viel Erfolgserlebnis, dass Kinder von sich aus die nächste Seite verlangen. 60 Rätsel und dazu 12 Bilder zum Ausmalen — nach der Suche nach Buchstaben kommt die Pause mit den Buntstiften.',
    features: [
      '60 Wortsuchrätsel',
      '12 Bilder zum Ausmalen',
      'Lesenlernen mit Spaß',
      'Große Buchstaben',
    ],
    coverImage: '/covers/meine-ersten-wortsuchratsel-stufe-1.webp',
    amazonUrl: 'https://amzn.eu/d/06ffGySu',
    featured: true,
    formatInches: '8,5 × 11 Zoll',
    pageCount: 108,
    isbn: '978-83-981441-5-5',
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/meine-ersten-wortsuchratsel-stufe-1/${n}.webp`),
    seo: {
      title: 'Wortsuchrätsel für Kinder ab 5 Jahren – Stufe 1',
      description:
        '60 einfache Wortsuchrätsel für Kinder von 5–6 Jahren, dazu 12 Ausmalbilder. Große Buchstaben und vertraute Wörter – Lesenlernen mit Spaß. Blick ins Buch.',
    },
  },
  {
    slug: 'meine-ersten-wortsuchratsel-stufe-2',
    publishedAt: '2026-08-24',
    author: 'Lotte Fuchs',
    title: 'Meine ersten Wortsuchrätsel',
    cardTitle: 'Meine ersten Wortsuchrätsel – Stufe 2',
    subtitle: 'Stufe 2: 6–7 Jahre',
    ageRange: '6–7 lat',
    category: 'wykreslanki',
    series: 'meine-ersten-wortsuchratsel',
    audience: 'dzieci',
    lang: 'de',
    description:
      'Die nächste Portion Wortsuchrätsel für einen guten Start — vertraute Wörter und ein übersichtliches Raster, das Lust auf mehr macht. Ideal, um das Lesen kurz vor der Einschulung zu festigen: 60 Rätsel und 12 Bilder zum Ausmalen als Belohnung zwischendurch.',
    features: [
      '60 Wortsuchrätsel',
      '12 Bilder zum Ausmalen',
      'Festigt das Lesen vor der Einschulung',
      'Große Buchstaben',
    ],
    coverImage: '/covers/meine-ersten-wortsuchratsel-stufe-2.webp',
    amazonUrl: 'https://amzn.eu/d/0cmPID9O',
    featured: true,
    formatInches: '8,5 × 11 Zoll',
    pageCount: 108,
    isbn: '978-83-981441-6-2',
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/meine-ersten-wortsuchratsel-stufe-2/${n}.webp`),
    seo: {
      title: 'Wortsuchrätsel für Kinder ab 6 Jahren – Stufe 2',
      description:
        '60 Wortsuchrätsel für Kinder von 6–7 Jahren, dazu 12 Ausmalbilder. Festigt das Lesen vor und nach der Einschulung. Mit Lösungen. Blick ins Buch.',
    },
  },
  {
    slug: 'sudoku-grossdruck-100',
    publishedAt: '2026-10-13',
    author: 'Kasia Zalewska',
    title: 'Sudoku Großdruck',
    subtitle: '120 Rätsel, leicht und mittel',
    ageRange: 'Dorośli',
    category: 'sudoku',
    series: 'sudoku-duzy-druk',
    audience: 'duzy-druk',
    lang: 'de',
    edition: 'sudoku-100',
    description:
      '120 Sudoku-Rätsel, gedruckt in wirklich großer Schrift. Zwei Rätsel pro Seite und große, übersichtliche Felder. Dieses Buch ist für alle, die gern täglich ein wenig logisch denken, aber genug von der winzigen Schrift in Zeitungsrätseln haben. Es beginnt mit leichten Rätseln zum Aufwärmen, danach steigt die Schwierigkeit allmählich – ohne Frust und ohne Langeweile. Sudoku ist eine entspannende Übung für Konzentration und Gedächtnis und eine schöne Alternative zu Fernseher und Handy. Ein ideales Geschenk für Mama, Papa, Oma oder Opa – zum Geburtstag, zu Weihnachten oder einfach so.',
    features: [
      '120 Sudoku-Rätsel (leicht und mittel)',
      'Große Schrift und große Felder – angenehm auch bei schwächerer Sehkraft',
      'Kurze Anleitung für Einsteiger',
      'Alle Lösungen am Ende des Buches',
    ],
    coverImage: '/covers/sudoku-grossdruck-100.webp',
    amazonUrl: 'https://www.amazon.de/dp/839829938X',
    featured: false,
    formatInches: '8,5 × 11 Zoll',
    pageCount: 96,
    isbn: '978-83-982993-8-1',
    sampleStart: 4,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/sudoku-grossdruck-100/${n}.webp`),
    seo: {
      title: 'Sudoku Großdruck – 120 leichte und mittlere Rätsel',
      description:
        '120 Sudoku-Rätsel in wirklich großer Schrift, leicht bis mittel. Zwei Rätsel pro Seite, große Felder, eine kurze Anleitung und alle Lösungen. Ein Geschenk für Oma und Opa.',
    },
  },
  {
    slug: 'sudoku-grossdruck-103',
    publishedAt: '2026-10-23',
    author: 'Kasia Zalewska',
    title: 'Sudoku Großdruck. Geschenkausgabe',
    cardTitle: 'Sudoku Großdruck – Geschenkausgabe',
    subtitle: '150 Rätsel, leicht, mittel und schwer',
    detailSubtitle: '150 Rätsel, leicht, mittel und schwer, mit Lösungen — im Hardcover',
    ageRange: 'Dorośli',
    category: 'sudoku',
    series: 'sudoku-duzy-druk',
    audience: 'duzy-druk',
    lang: 'de',
    edition: 'sudoku-103',
    description:
      'Ein Geschenk für alle, die gern knobeln: 150 Sudoku-Rätsel in großer, gut lesbarer Schrift, in einem festen Hardcover. Nur zwei Rätsel pro Seite – jedes Gitter ist 11 cm breit, die Kästchen messen 1,2 cm, so bleibt viel Platz für Notizen mit dem Bleistift. Gleich auf der ersten Seite ist Platz für eine persönliche Widmung mit den Zeilen „Für“ und „Von“. Drei Stufen mit je 50 Rätseln, von leicht bis schwer. Jede Stufe beginnt mit einem Zitat, von Lichtenberg oder Goethe, und alle Lösungen stehen hinten im Buch.',
    features: [
      '150 Sudoku-Rätsel in drei Stufen: je 50 leichte, mittlere und schwere',
      'Großdruck: Gitter 11 cm breit, zwei Rätsel pro Seite',
      'Festes Hardcover mit Widmungsseite',
      'Alle Lösungen am Ende des Buches, vier pro Seite',
    ],
    coverImage: '/covers/sudoku-grossdruck-103.webp',
    amazonUrl: 'https://www.amazon.de/dp/839839014X',
    featured: false,
    formatInches: '8,25 × 11 Zoll',
    hardcover: true,
    pageCount: 122,
    isbn: '978-83-983901-4-9',
    sampleStart: 3,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/sudoku-grossdruck-103/${n}.webp`),
    seo: {
      title: 'Sudoku Großdruck Geschenkausgabe – 150 Rätsel im Hardcover',
      description:
        '150 Sudoku-Rätsel in großer Schrift, leicht bis schwer, im festen Hardcover mit Widmungsseite. Alle Lösungen hinten im Buch. Ein Geschenk für Oma und Opa.',
    },
  },
  {
    slug: 'suetterlin-lesen-und-schreiben-lernen',
    publishedAt: '2026-12-28',
    author: 'Magdalena Fuhrmann',
    title: 'Sütterlin lesen und schreiben lernen',
    subtitle: 'Übungsheft für die alte deutsche Schrift',
    ageRange: 'Dorośli',
    category: 'pismo',
    series: 'handschrift',
    audience: 'dorosli',
    lang: 'de',
    description:
      'Was steht in Omas Briefen? Vielleicht liegen auch bei Ihnen noch Briefe der Großeltern in einer Schublade, ein Poesiealbum oder ein Kochbuch mit handgeschriebenen Rezepten. Vieles davon ist in Sütterlin geschrieben, der Schrift, die in Deutschland vielerorts von 1915 bis 1941 in der Schule gelernt wurde. Dieses Übungsheft führt Sie Schritt für Schritt durch das ganze Alphabet: Sie fahren die Buchstaben nach, schreiben sie selbst und lesen nach jeder Gruppe gleich die ersten Wörter. Später lesen Sie Postkarten, Rezepte, Briefe und Einträge aus dem Kirchenbuch. Vorkenntnisse brauchen Sie nicht.',
    features: [
      'Alle Klein- und Großbuchstaben mit Schreibweg: Anfangspunkt, Pfeile und Reihenfolge',
      'Über 30 Lesestücke: Postkarten, Briefe, Rezepte, ein Schulzeugnis, ein Haushaltsbuch, Einträge aus dem Kirchenbuch',
      'Langes s, rundes s und ß verständlich erklärt',
      'Sprichwörter, Dichterworte, Rätsel und Wortsuche in Sütterlin',
      'Alle Lösungen und das Alphabet auf einer Seite zum Heraustrennen',
    ],
    coverImage: '/covers/suetterlin-lesen-und-schreiben-lernen.webp',
    amazonUrl: 'https://www.amazon.de/dp/B0HY34FQQ3',
    featured: true,
    formatInches: '8,5 × 11 Zoll',
    pageCount: 136,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/suetterlin-lesen-und-schreiben-lernen/${n}.webp`),
    seo: {
      title: 'Sütterlin lesen und schreiben lernen – Übungsheft',
      description:
        'Sütterlin lernen mit Übungsheft: alle Buchstaben mit Schreibweg, über 30 Lesestücke von der Postkarte bis zum Kirchenbuch, Rätsel und alle Lösungen. Für Erwachsene, ohne Vorkenntnisse.',
      keywords: ['Sütterlin lernen', 'Sütterlin Übungsheft', 'alte deutsche Schrift lesen', 'altdeutsche Schrift', 'Omas Briefe lesen', 'Ahnenforschung'],
    },
  },
  {
    slug: 'large-print-sudoku-100',
    publishedAt: '2026-09-11',
    author: 'Kasia Zalewska',
    title: 'Large Print Sudoku',
    cardTitle: 'Large Print Sudoku – Easy & Medium',
    subtitle: '120 puzzles, easy and medium',
    ageRange: 'Dorośli',
    category: 'sudoku',
    series: 'sudoku-duzy-druk',
    audience: 'duzy-druk',
    lang: 'en',
    edition: 'sudoku-100',
    description:
      '120 Sudoku puzzles printed in a really large font. Two puzzles per page, clear grids, and plenty of space for notes. This book was created for people who enjoy a daily dose of logical thinking but are tired of the tiny print found in newspaper puzzle books. You’ll start with simple puzzles to warm up, and the difficulty gradually increases, so there’s no frustration and no boredom. Solving Sudoku is a relaxing way to exercise your concentration and memory — a great alternative to watching TV or spending time on your phone. An ideal gift for Mom, Dad, Grandma, or Grandpa — for a birthday, the holidays, or simply as a thoughtful gift for no particular occasion.',
    features: [
      '120 unique Sudoku puzzles (easy and medium difficulty)',
      'Large print and spacious grids, comfortable even for readers with poor eyesight',
      'A short introduction for those who are just getting started',
      'Complete solutions at the back of the book',
    ],
    coverImage: '/covers/large-print-sudoku-100.webp',
    amazonUrl: 'https://a.co/d/0ckW3d2Q',
    featured: true,
    formatInches: '8.5 × 11 in',
    pageCount: 96,
    isbn: '978-83-982993-0-5',
    sampleStart: 4,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/large-print-sudoku-100/${n}.webp`),
    seo: {
      title: 'Large Print Sudoku – 120 Easy and Medium Puzzles for Seniors',
      description:
        '120 Sudoku puzzles in a really large font, easy to medium. Two puzzles per page, clear grids, a beginner’s introduction and full solutions. A gift for Grandma or Grandpa.',
    },
  },
  {
    slug: 'large-print-sudoku-101',
    publishedAt: '2026-09-20',
    author: 'Kasia Zalewska',
    title: 'Large Print Sudoku',
    cardTitle: 'Large Print Sudoku – Hard',
    subtitle: '120 puzzles, hard and very hard',
    ageRange: 'Dorośli',
    category: 'sudoku',
    series: 'sudoku-duzy-druk',
    audience: 'duzy-druk',
    lang: 'en',
    edition: 'sudoku-101',
    description:
      '120 challenging Sudoku puzzles printed in a really large font. Two puzzles per page, clear grids, and plenty of space for notes. This book is for those who have outgrown easy grids and want a real challenge for the mind — without squinting at tiny print. The puzzles are arranged in two levels, hard and then very hard, and the introduction explains the advanced methods you will need along the way: pairs, X-Wing, Swordfish and XY-Wing.',
    features: [
      '120 unique Sudoku puzzles (hard and very hard difficulty)',
      'Large print and spacious grids — two puzzles per page',
      'An introduction to advanced methods: pairs, X-Wing, Swordfish, XY-Wing',
      'Complete solutions at the back of the book',
    ],
    coverImage: '/covers/large-print-sudoku-101.webp',
    amazonUrl: 'https://a.co/d/0ffwaVcr',
    featured: true,
    formatInches: '8.5 × 11 in',
    pageCount: 100,
    isbn: '978-83-982993-4-3',
    sampleStart: 4,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/large-print-sudoku-101/${n}.webp`),
    seo: {
      title: 'Large Print Sudoku – 120 Hard and Very Hard Puzzles',
      description:
        '120 hard and very hard Sudoku puzzles in a really large font. Two puzzles per page, an introduction to advanced methods (X-Wing, Swordfish, XY-Wing) and full solutions.',
    },
  },
  {
    slug: 'large-print-sudoku-102',
    publishedAt: '2026-09-27',
    author: 'Kasia Zalewska',
    title: 'Large Print Sudoku',
    cardTitle: 'Large Print Sudoku – Beginners',
    subtitle: '150 puzzles for beginners, warm-up and easy',
    ageRange: 'Dorośli',
    category: 'sudoku',
    series: 'sudoku-duzy-druk',
    audience: 'duzy-druk',
    lang: 'en',
    edition: 'sudoku-102',
    description:
      '150 Sudoku puzzles for beginners, printed in a really large font. Two puzzles per page, clear grids, and plenty of space for notes. A gentle start: first a warm-up, where careful looking is enough, then the easy level. The step-by-step introduction shows two simple methods and what to do when you get stuck — a good first Sudoku book, and a calm daily habit for the mind.',
    features: [
      '150 unique Sudoku puzzles (warm-up and easy difficulty)',
      'Large print and spacious grids — two puzzles per page',
      'A step-by-step guide for beginners',
      'Complete solutions at the back of the book',
    ],
    coverImage: '/covers/large-print-sudoku-102.webp',
    amazonUrl: 'https://a.co/d/085EeTeZ',
    featured: true,
    formatInches: '8.5 × 11 in',
    pageCount: 122,
    isbn: '978-83-982993-6-7',
    sampleStart: 3,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/large-print-sudoku-102/${n}.webp`),
    seo: {
      title: 'Large Print Sudoku for Beginners – 150 Easy Puzzles',
      description:
        '150 easy Sudoku puzzles for beginners in a really large font. Two puzzles per page, a step-by-step guide and full solutions. A calm first Sudoku book.',
    },
  },
  {
    slug: 'large-print-sudoku-103',
    publishedAt: '2026-10-23',
    author: 'Kasia Zalewska',
    title: 'Large Print Sudoku. Gift Edition',
    cardTitle: 'Large Print Sudoku – Gift Edition',
    subtitle: '150 puzzles, easy, medium and hard',
    detailSubtitle: '150 puzzles, easy, medium and hard, with solutions — in hardcover',
    ageRange: 'Dorośli',
    category: 'sudoku',
    series: 'sudoku-duzy-druk',
    audience: 'duzy-druk',
    lang: 'en',
    edition: 'sudoku-103',
    description:
      'A gift for anyone who loves a good puzzle: 150 Sudoku puzzles printed in large, easy-to-read digits, in a sturdy hardcover. The cells are a fifth larger than in a typical Sudoku, so writing in them is comfortable — no magnifying glass, no squinting. The first page is left for your dedication: fill in “For” and “From”, and the book becomes a personal gift. There are three levels of 50 puzzles each, from easy to hard. Each level opens with a short quote, from Lewis Carroll or Arthur Conan Doyle, and all the solutions are at the back.',
    features: [
      '150 unique Sudoku puzzles in three levels: 50 easy, 50 medium, 50 hard',
      'Large print: 11 cm (4.3 in) grids, two per page',
      'Sturdy hardcover with a dedication page at the front',
      'Complete solutions at the back of the book, four per page',
    ],
    coverImage: '/covers/large-print-sudoku-103.webp',
    amazonUrl: 'https://www.amazon.com/dp/8398390158',
    featured: true,
    formatInches: '8.25 × 11 in',
    hardcover: true,
    pageCount: 122,
    isbn: '978-83-983901-5-6',
    sampleStart: 3,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/large-print-sudoku-103/${n}.webp`),
    seo: {
      title: 'Large Print Sudoku Gift Edition – 150 Puzzles in Hardcover',
      description:
        '150 large print Sudoku puzzles, easy, medium and hard, in a sturdy hardcover with a dedication page. Full solutions at the back. A gift for Grandma or Grandpa.',
    },
  },
  {
    slug: 'sudoku-300-puzzles-200',
    publishedAt: '2026-09-15',
    author: 'Kasia Zalewska',
    title: 'Sudoku',
    subtitle: '300 puzzles from easy to very hard',
    ageRange: 'Dorośli',
    category: 'sudoku',
    series: 'lamiglowki-logiczne',
    audience: 'dorosli',
    lang: 'en',
    edition: 'sudoku-200',
    description:
      'One grid, nine digits and a moment just for you. This book holds 300 classic Sudoku puzzles arranged from the easiest to the hardest: 60 easy, 90 medium, 90 hard and 60 very hard. The levels match those of popular Sudoku websites, so the easy ones really are easy and the very hard ones give experienced solvers a real challenge. The introduction teaches the methods in the order you will need them: two basic ones first, then eliminations and candidates, and finally pairs, triples and the X-Wing. Perfect for travel, a morning coffee or an evening away from screens. A great gift for anyone who loves puzzles, and for yourself.',
    features: [
      '300 Sudoku puzzles in four levels: 60 easy, 90 medium, 90 hard and 60 very hard',
      'An introduction to solving methods, from the basics to pairs, triples and the X-Wing',
      'Four puzzles per page, each labelled with its level',
      'Full solutions at the back of the book',
    ],
    coverImage: '/covers/sudoku-300-puzzles-200.webp',
    amazonUrl: 'https://a.co/d/0icV7JLn',
    isbn: '978-83-982993-2-9',
    featured: true,
    formatInches: '8.5 × 11 in',
    pageCount: 132,
    sampleStart: 3,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/sudoku-300-puzzles-200/${n}.webp`),
    seo: {
      title: '300 Sudoku Puzzles – From Easy to Very Hard',
      description:
        '300 classic Sudoku puzzles in four levels, from easy to very hard. An introduction to methods from the basics to pairs, triples and the X-Wing. Full solutions included.',
    },
  },
  {
    // Wydanie EN tomu 400 — czeka na publikację w KDP. Gdy będzie link (amazon.com):
    // wpisać amazonUrl, usunąć comingSoon, dodać isbn.
    slug: 'killer-sudoku-400-en',
    publishedAt: '2026-10-21',
    author: 'Kasia Zalewska',
    title: 'Killer Sudoku',
    subtitle: '150 easy puzzles for beginners',
    ageRange: 'Dorośli',
    category: 'sudoku',
    series: 'lamiglowki-logiczne',
    audience: 'dorosli',
    lang: 'en',
    edition: 'killer-sudoku-400',
    description:
      'Enjoy Sudoku and fancy trying something new? Killer Sudoku keeps the classic rules and adds a little simple arithmetic: besides filling every row, column and box with the digits 1 to 9, the digits in each cage must add up to the number shown. 150 puzzles arranged from the easiest to the hardest, with starting digits to get you going — great practice for logic and mental arithmetic, without the frustration.',
    features: [
      '150 puzzles for beginners, from the easiest to the hardest',
      'A starter guide: the rules, three basic techniques and the rule of 45',
      'Cage-sum tables for two-, three- and four-cell cages',
      'Complete solutions at the back of the book',
    ],
    coverImage: '/covers/killer-sudoku-400-en.webp',
    amazonUrl: 'https://www.amazon.com/dp/8398390123',
    featured: false,
    formatInches: '8.5 × 11 in',
    pageCount: 110,
    isbn: '978-83-983901-2-5',
    sampleStart: 4,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/killer-sudoku-400-en/${n}.webp`),
    seo: {
      title: 'Killer Sudoku – 150 Easy Puzzles for Beginners',
      description:
        '150 easy Killer Sudoku puzzles with starting digits. A starter guide with the rule of 45, cage-sum tables and full solutions. A gentle way into a new puzzle.',
    },
  },
  {
    slug: 'kakuro-puzzle-book-for-beginners',
    publishedAt: '2026-08-26',
    author: 'Kate Zale',
    title: 'Kakuro Puzzle Book for Beginners',
    cardTitle: 'Kakuro for Beginners',
    subtitle: '192 cross-sum puzzles, super easy to normal',
    detailSubtitle:
      '192 cross-sum puzzles from super easy to normal — with a step-by-step solving tutorial and complete answer key',
    ageRange: 'Dorośli',
    category: 'inne',
    series: 'lamiglowki-logiczne',
    audience: 'dorosli',
    lang: 'en',
    description:
      'Never solved a Kakuro? Start here. Kakuro is a number-logic puzzle, a little like a crossword made of sums: every white cell holds a digit from 1 to 9, the clues tell you what each run adds up to, and no digit may repeat within a run. Before puzzle 1, a step-by-step tutorial solves two complete puzzles with you, one without notes and one with pencil notes, and a reference table lists the sums that have only one possible set of digits. Then 192 puzzles take you from Super Easy to Normal, with the grids growing as you go: 6×6, then 8×8, then 10×10.',
    features: [
      '192 puzzles: 32 Super Easy, 64 Easy and 96 Normal',
      'Step-by-step tutorial with two fully solved example puzzles',
      'Super Easy and Easy: four puzzles per page; Normal: two per page on larger grids, with room to write',
      'One solution per puzzle, solvable by logic alone; full answer key at the back',
    ],
    coverImage: '/covers/kakuro-puzzle-book-for-beginners.webp',
    amazonUrl: 'https://www.amazon.com/dp/8398144181',
    featured: false,
    formatInches: '8.5 × 11 in',
    pageCount: 120,
    isbn: '978-83-981441-8-6',
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/kakuro-puzzle-book-for-beginners/${n}.webp`),
    seo: {
      title: 'Kakuro Puzzle Book for Beginners – 192 Cross-Sum Puzzles',
      description:
        '192 Kakuro puzzles for beginners, from super easy to normal, with a step-by-step tutorial, a table of unique sums and a full answer key. Solvable by logic alone.',
    },
  },
  {
    slug: 'hiragana-i-katakana-w-24-dni',
    publishedAt: '2026-12-24',
    author: 'Bronisława Sadek',
    title: 'Hiragana i katakana w 24 dni',
    subtitle: 'Zeszyt ćwiczeń do nauki japońskiego pisma',
    detailSubtitle: 'Zeszyt ćwiczeń: pisanie krok po kroku, słówka i wykreślanki',
    ageRange: 'Dorośli i młodzież',
    category: 'nauka-jezykow',
    series: 'wykreslanki-jezykowe',
    audience: 'dorosli',
    lang: 'pl',
    description:
      'Hiragana i katakana to nie tysiące znaków, tylko po 46 podstawowych. Ten zeszyt prowadzi przez oba japońskie alfabety po kilka znaków dziennie: najpierw 12 dni hiragany, potem 12 dni katakany. Nowe znaki piszesz kreska po kresce, a zaraz potem ćwiczysz je w prawdziwych japońskich słowach: uzupełniasz, łączysz w pary, szukasz w wykreślance ułożonej tylko ze znaków, które już znasz, i przepisujesz całe zdanie. Na koniec czytasz Japonię: szyldy na ulicy, stacje kolejowe w Tokio, menu w kawiarni, dźwięki z mangi i list od koleżanki. Dla początkujących: nie trzeba znać ani jednego japońskiego słowa.',
    features: [
      'Każdy znak z kolejnością i kierunkiem kresek oraz kratkami do pisania',
      '42 wykreślanki i ponad 900 słówek z transkrypcją i polskim znaczeniem',
      '51 japońskich zdań do przepisania, z tłumaczeniem',
      '6 powtórek, strony ze znakami, które łatwo pomylić, i test końcowy',
      'Plan 24 dni do odhaczania, tablice obu alfabetów, odpowiedzi i dyplom',
    ],
    coverImage: '/covers/hiragana-i-katakana-w-24-dni.webp',
    amazonUrl: 'https://www.amazon.pl/dp/B0HXLVY1FF',
    featured: false,
    formatInches: '8,5 × 11 cala',
    pageCount: 154,
    sampleStart: 3,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/hiragana-i-katakana-w-24-dni/${n}.webp`),
    seo: {
      title: 'Hiragana i katakana w 24 dni – zeszyt ćwiczeń',
      description:
        'Japońskie pismo od zera: hiragana i katakana kreska po kresce, 42 wykreślanki, ponad 900 słówek z polskim znaczeniem, powtórki, test i odpowiedzi. Duży zeszyt na 24 dni.',
      keywords: ['hiragana', 'katakana', 'nauka japońskiego dla początkujących', 'japoński zeszyt ćwiczeń', 'alfabet japoński'],
    },
  },
  {
    slug: 'znajdz-zakresl-zapamietaj-angielski-czasowniki',
    publishedAt: '2026-10-15',
    author: 'Kasia Zalewska',
    title: 'Znajdź, zakreśl, zapamiętaj',
    cardTitle: 'Znajdź, zakreśl, zapamiętaj – angielski',
    subtitle: 'Angielski – czasowniki nieregularne',
    detailSubtitle:
      'Angielski – czasowniki nieregularne · Wykreślanki i zdania z lukami. Ćwiczenia dla młodzieży i dorosłych',
    ageRange: '13+',
    category: 'nauka-jezykow',
    series: 'wykreslanki-jezykowe',
    audience: 'dorosli',
    lang: 'pl',
    description:
      'Wykreślanki dla nastolatków i dorosłych, którzy chcą wreszcie opanować angielskie czasowniki nieregularne. Na każdej rozkładówce plansza z wyrazami do odszukania po lewej, po prawej słówka, których szukasz, a następnie luki i zdania do uzupełnienia.',
    features: [
      '184 czasowniki: 120 podstawowych i 64 zaawansowane',
      '40 wykreślanek na rozkładówkach – plansza po lewej, zadania po prawej',
      '2 poziomy po 5 części – od wyszukiwania form do zdań z lukami',
      'Czasowniki ułożone rodzinami i 40 angielskich powiedzeń',
      '2 testy „Sprawdź się!”, tabela wszystkich form i rozwiązania',
    ],
    coverImage: '/covers/znajdz-zakresl-zapamietaj-angielski-czasowniki.webp',
    amazonUrl: 'https://www.amazon.pl/dp/8398299398',
    featured: false,
    formatInches: '8,5 × 11 cala',
    pageCount: 126,
    isbn: '978-83-982993-9-8',
    sampleStart: 2,
    samplePages: [1, 2, 3, 4, 5, 6, 7].map(
      (n) => `/samples/znajdz-zakresl-zapamietaj-angielski-czasowniki/${n}.webp`,
    ),
    seo: {
      title: 'Angielskie czasowniki nieregularne w wykreślankach',
      description:
        '184 angielskie czasowniki nieregularne w 40 wykreślankach: plansze, luki i zdania w Past Simple i Present Perfect, 2 testy i tabela form. Dla młodzieży i dorosłych.',
      keywords: [
        'czasowniki nieregularne angielski',
        'irregular verbs ćwiczenia',
        'nauka angielskiego',
        'wykreślanki po angielsku',
        'Past Simple Present Perfect ćwiczenia',
      ],
    },
  },
  {
    slug: 'hiszpanski-w-wykreslankach-a1-a2',
    publishedAt: '2026-11-25',
    author: 'Lisa Macias',
    title: 'Hiszpański w wykreślankach',
    cardTitle: 'Hiszpański w wykreślankach A1–A2',
    subtitle: 'Ucz się słówek przez zabawę. Poziom A1–A2',
    detailSubtitle: 'Ucz się słówek przez zabawę. Poziom A1–A2 dla początkujących · 70 wykreślanek, 1120 słów z polskim tłumaczeniem',
    ageRange: 'Dorośli',
    category: 'nauka-jezykow',
    series: 'wykreslanki-jezykowe',
    audience: 'dorosli',
    lang: 'pl',
    description:
      'Nauka nie musi być nudna! W tej książce każde hiszpańskie słówko ukryło się w gąszczu liter. Szukając go, mimowolnie powtarzasz je w głowie, więc zostaje w pamięci na dłużej. To 70 wykreślanek ze słownictwem z poziomu A1–A2, dla początkujących i dla tych, którzy chcą odświeżyć hiszpański sprzed lat. Przy każdym słowie od razu jest polskie tłumaczenie, więc nie trzeba sięgać po słownik.',
    features: [
      '70 wykreślanek i 1120 słów z poziomu A1–A2, każda plansza na inny temat',
      'Polskie tłumaczenie przy każdym słowie, tuż pod planszą',
      'Rzeczowniki z rodzajnikiem (el pan, la playa)',
      'Hiszpański z Hiszpanii, a do tego polskie miasta i polska kuchnia po hiszpańsku',
      'Rozwiązania wszystkich plansz na końcu książki',
    ],
    coverImage: '/covers/hiszpanski-w-wykreslankach-a1-a2.webp',
    coverAspect: '850/1203', // 145×205 mm: ramka 3:4 ucinała górę i dół
    amazonUrl: 'https://www.amazon.pl/dp/8398452420',
    featured: false,
    formatInches: '5,71 × 8,07 cala',
    pageCount: 86,
    isbn: '978-83-984524-2-7',
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/hiszpanski-w-wykreslankach-a1-a2/${n}.webp`),
    seo: {
      title: 'Hiszpański w wykreślankach A1–A2 – 1120 słówek',
      description:
        '70 wykreślanek do nauki hiszpańskiego dla początkujących (A1–A2): 1120 słów z polskim tłumaczeniem, rzeczowniki z rodzajnikiem, hiszpański z Hiszpanii i rozwiązania.',
      keywords: ['hiszpański dla początkujących', 'wykreślanki hiszpański', 'słówka hiszpańskie', 'hiszpański A1', 'nauka hiszpańskiego'],
    },
  },
  {
    slug: 'hiszpanski-w-wykreslankach-tom-2-a2-b1',
    publishedAt: '2026-12-17',
    author: 'Lisa Macias',
    title: 'Hiszpański w wykreślankach. Tom 2',
    cardTitle: 'Hiszpański w wykreślankach A2–B1. Tom 2',
    subtitle: 'Ucz się słówek przez zabawę. Poziom A2–B1',
    detailSubtitle: 'Ucz się słówek przez zabawę. Poziom A2–B1 dla średnio zaawansowanych · 88 wykreślanek, 1408 słów z polskim tłumaczeniem',
    ageRange: 'Dorośli',
    category: 'nauka-jezykow',
    series: 'wykreslanki-jezykowe',
    audience: 'dorosli',
    lang: 'pl',
    description:
      'Podstawy hiszpańskiego już masz? Czas na więcej słówek, i to w formie zabawy! Każde słówko ukryło się w gąszczu liter, a szukając go, mimowolnie powtarzasz je w głowie. To 88 wykreślanek ze słownictwem z poziomu A2–B1: dla tych, którzy skończyli pierwszy tom, kurs dla początkujących albo chcą odświeżyć hiszpański sprzed lat. Przy każdym słowie od razu jest polskie tłumaczenie, więc nie trzeba sięgać po słownik.',
    features: [
      '88 wykreślanek i 1408 słów z poziomu A2–B1, każda plansza na inny temat',
      'Ani jednego słowa z tomu 1: obie książki razem to ponad 2500 słów',
      'Polskie tłumaczenie przy każdym słowie, tuż pod planszą',
      'Rzeczowniki z rodzajnikiem (el sueldo, la huelga)',
      'Tematy z życia: praca i pieniądze, mieszkanie, zdrowie, media, podróże, sztuka, przyroda',
      'Hiszpański z Hiszpanii i rozwiązania wszystkich plansz',
    ],
    coverImage: '/covers/hiszpanski-w-wykreslankach-tom-2-a2-b1.webp',
    coverAspect: '850/1203', // 145×205 mm
    amazonUrl: 'https://www.amazon.pl/dp/8398452471',
    featured: false,
    formatInches: '5,71 × 8,07 cala',
    pageCount: 108,
    isbn: '978-83-984524-7-2',
    samplePages: [1, 2, 3, 4, 5, 6, 7].map((n) => `/samples/hiszpanski-w-wykreslankach-tom-2-a2-b1/${n}.webp`),
    seo: {
      title: 'Hiszpański w wykreślankach A2–B1. Tom 2 – 1408 słówek',
      description:
        '88 wykreślanek do nauki hiszpańskiego na poziomie A2–B1: 1408 nowych słów z polskim tłumaczeniem, rzeczowniki z rodzajnikiem, hiszpański z Hiszpanii i rozwiązania.',
      keywords: ['hiszpański średnio zaawansowany', 'wykreślanki hiszpański', 'słówka hiszpańskie', 'hiszpański B1', 'nauka hiszpańskiego'],
    },
  },
  {
    slug: 'znajdz-zakresl-zapamietaj-niemiecki-biznesowy',
    publishedAt: '2026-10-19',
    author: 'Kasia Zalewska',
    title: 'Znajdź, zakreśl, zapamiętaj',
    cardTitle: 'Znajdź, zakreśl, zapamiętaj – niemiecki',
    subtitle: 'Niemiecki – słownictwo biznesowe',
    detailSubtitle:
      'Niemiecki – słownictwo biznesowe · Wykreślanki i zdania z lukami. Poziom C1–C2',
    ageRange: 'Dorośli',
    category: 'nauka-jezykow',
    series: 'wykreslanki-jezykowe',
    audience: 'dorosli',
    lang: 'pl',
    description:
      'Wykreślanki dla osób, które znają niemiecki na poziomie C1 i chcą brzmieć jak niemieckie biuro: wiedzieć, że decyzję się trifft, a nie macht, i że Konkurs to upadłość, a nie konkurs. Na każdej rozkładówce plansza po lewej, a po prawej zdania z życia firmy z lukami do uzupełnienia i ich polskie tłumaczenia. Najpierw wpisujesz brakujące słowo, potem szukasz go w planszy — tak sprawdzasz odpowiedź.',
    features: [
      '32 wykreślanki na rozkładówkach i 576 zdań z lukami',
      '5 części: słownictwo specjalistyczne, Funktionsverbgefüge, korespondencja, umowy i negocjacje, idiomy i fałszywi przyjaciele',
      '2 testy „Sprawdź się!” i słowniczek Funktionsverbgefüge',
      'Rozwiązania wszystkich wykreślanek',
    ],
    coverImage: '/covers/znajdz-zakresl-zapamietaj-niemiecki-biznesowy.webp',
    amazonUrl: 'https://www.amazon.pl/dp/8398390107',
    featured: false,
    formatInches: '8,5 × 11 cala',
    pageCount: 92,
    isbn: '978-83-983901-0-1',
    sampleStart: 2,
    samplePages: [1, 2, 3, 4, 5, 6, 7].map(
      (n) => `/samples/znajdz-zakresl-zapamietaj-niemiecki-biznesowy/${n}.webp`,
    ),
    seo: {
      title: 'Niemiecki biznesowy C1–C2 w wykreślankach',
      description:
        '576 zdań z lukami i 32 wykreślanki: słownictwo specjalistyczne, Funktionsverbgefüge, korespondencja, umowy, idiomy i fałszywi przyjaciele. Niemiecki biznesowy C1–C2.',
      keywords: [
        'niemiecki biznesowy',
        'niemiecki C1 ćwiczenia',
        'Funktionsverbgefüge',
        'korespondencja handlowa niemiecki',
        'słownictwo biznesowe niemiecki',
      ],
    },
  },
  // Spanish Word Search (EN, seria „Learn Spanish the Fun Way”): okładki i podglądy
  // robi scripts/make_spanish_word_search.py.
  {
    slug: 'spanish-word-search-beginner',
    publishedAt: '2026-10-27',
    author: 'Lisa Macias',
    title: 'Spanish Word Search',
    cardTitle: 'Spanish Word Search – Beginner',
    subtitle: 'Volume 1 · Beginner (A1–A2)',
    detailSubtitle:
      'Volume 1 · Beginner (A1–A2) — learn Spanish vocabulary with 87 themed puzzles: 1,431 everyday words with English translations',
    ageRange: '13+',
    category: 'nauka-jezykow',
    series: 'spanish-word-search',
    audience: 'dorosli',
    lang: 'en',
    description:
      'Learn Spanish the fun way. Every page of this book is one everyday topic: the family, the kitchen, the weather, the airport, the market. Under each grid you get the list of words with their English meanings, nouns with their articles – la madre · mother. Find the Spanish word in the grid, circle it, say it out loud. By the end of the page you have read, found and said every word on it – and you have a whole sentence to use: ¿Tienes hermanos? · Do you have any brothers or sisters? The vocabulary is the Spanish of Spain (el coche, el ordenador, el móvil), with American English translations; where Latin America uses another word, a note under the list tells you.',
    features: [
      '87 themed word searches, one per page, with big, clear 15 × 15 grids',
      '1,431 Spanish words for daily life, each with its English translation',
      '87 “Say it!” phrases, one under every puzzle, for the hotel, the café, the doctor, the station',
      'Latin American words where they differ: el coche → el carro',
      'Articles on every noun (el / la), so you learn the gender with the word',
      'Real Spanish spelling: accents and ñ stay in the grid',
      'A pronunciation page at the front and a short test at the end',
      'Words run forwards, down and diagonally – never backwards; complete solutions at the back',
    ],
    coverImage: '/covers/spanish-word-search-beginner.webp',
    amazonUrl: 'https://www.amazon.com/dp/B0HPFZ2WB2',
    featured: false,
    formatInches: '8.5 × 11 in',
    pageCount: 108,
    sampleStart: 2,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/spanish-word-search-beginner/${n}.webp`),
    seo: {
      title: 'Spanish Word Search for Beginners (A1–A2) – 87 Puzzles',
      description:
        'Learn Spanish vocabulary with 87 themed word search puzzles: 1,431 everyday words with English translations, articles on every noun and complete solutions. Level A1–A2.',
    },
  },
  {
    slug: 'spanish-word-search-intermediate',
    publishedAt: '2026-11-01',
    author: 'Lisa Macias',
    title: 'Spanish Word Search',
    cardTitle: 'Spanish Word Search – Intermediate',
    subtitle: 'Volume 2 · Intermediate (A2–B1)',
    detailSubtitle:
      'Volume 2 · Intermediate (A2–B1) — 1,461 more Spanish words in 84 themed puzzles: work, health, travel, media and false friends',
    ageRange: '13+',
    category: 'nauka-jezykow',
    series: 'spanish-word-search',
    audience: 'dorosli',
    lang: 'en',
    description:
      'The next step after the basics: 1,461 new Spanish words. The list under each grid gives the Spanish word with its English meaning, nouns with their article – el éxito · success. Find the word in the grid, circle it and say it out loud. Then say the sentence in the box: ¿Me haces un favor? · Can you do me a favor? When the page is done, cover the Spanish and test yourself. That small effort is what moves a word from "I\'ve seen it" to "I know it". Spanish of Spain with American English translations; where Latin America uses another word, a note under the list often tells you.',
    features: [
      '84 themed word searches, one per page',
      '1,461 new words for work and study, health, travel, the news, technology and society',
      'Tricky words: false friends (embarazada, éxito, constipado), look-alikes and opposites',
      '84 “Say it!” phrases, one under every puzzle, for the pharmacy, the office, the road',
      'Latin American words where they differ: el neumático → la llanta',
      'Articles on every noun (el / la)',
      'A page of word endings and pronunciation at the front and a short test at the end',
      'Words also run diagonally upward; complete solutions at the back',
    ],
    coverImage: '/covers/spanish-word-search-intermediate.webp',
    amazonUrl: 'https://www.amazon.com/dp/B0HPZQS224',
    featured: false,
    formatInches: '8.5 × 11 in',
    pageCount: 104,
    sampleStart: 2,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/spanish-word-search-intermediate/${n}.webp`),
    seo: {
      title: 'Spanish Word Search – Intermediate (A2–B1), 84 Puzzles',
      description:
        'Build an intermediate Spanish vocabulary with 84 themed word search puzzles: 1,461 words for work, health, travel and media, plus false friends. With English translations and solutions.',
    },
  },
  {
    slug: 'spanish-word-search-verbs',
    publishedAt: '2026-11-01',
    author: 'Lisa Macias',
    title: 'Spanish Word Search',
    cardTitle: 'Spanish Word Search – Verbs',
    subtitle: 'Volume 3 · Verbs (A2–B1)',
    detailSubtitle:
      'Volume 3 · Verbs (A2–B1) — master Spanish verb conjugation with 78 puzzles: 1,256 forms in the present, past, future and commands',
    ageRange: '13+',
    category: 'nauka-jezykow',
    series: 'spanish-word-search',
    audience: 'dorosli',
    lang: 'en',
    description:
      'Spanish verbs stick when you have to find them. The Spanish forms are not printed in the list: the clue gives you the meaning and the verb – we live (vivir) – and the grid hides the form, VIVIMOS. The puzzles go tense by tense, and most work with one group of verbs, so you work the form out from the rule instead of memorizing lists. Then one form from the grid completes the sentence in the box: ¿A qué hora ______? · What time did you arrive? Spanish of Spain, including vosotros, with American English clues.',
    features: [
      '78 word searches with 1,256 verb forms, one puzzle per page',
      '7 parts: present (regular and irregular), gerunds and participles, preterite, imperfect, future and conditional, commands',
      'A one-page grammar table at the start of every part',
      '78 “Use it!” sentences: one form from every grid goes into a real sentence',
      'Stem changers (pienso, duermo, pido), irregular yo forms (tengo, hago) and reflexive commands',
      'Words run in all 8 directions, backwards too',
      'A short test at the end and complete solutions at the back',
    ],
    coverImage: '/covers/spanish-word-search-verbs.webp',
    amazonUrl: 'https://www.amazon.com/dp/B0HPZVMWZ6',
    featured: false,
    formatInches: '8.5 × 11 in',
    pageCount: 104,
    sampleStart: 3,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/spanish-word-search-verbs/${n}.webp`),
    seo: {
      title: 'Spanish Word Search – Verbs: 78 Conjugation Puzzles',
      description:
        'Practice Spanish verb conjugation with 78 word search puzzles: 1,256 forms in the present, preterite, imperfect, future, conditional and commands. Grammar tables and solutions included.',
    },
  },
  {
    slug: 'dziennik-na-5-lat',
    publishedAt: '2026-11-27',
    author: 'Antonina Pietrzyk',
    title: 'Dziennik na 5 lat',
    subtitle: 'Jedno pytanie dziennie',
    detailSubtitle: 'Jedno pytanie dziennie · 366 pytań na pięć lat wspomnień',
    ageRange: 'Dorośli',
    category: 'planery',
    series: 'planery',
    audience: 'dorosli',
    lang: 'pl',
    description:
      'Każdego dnia odpowiadasz na jedno pytanie. Za rok wracasz na tę samą stronę, odpowiadasz na to samo pytanie i czytasz, co pisałaś rok wcześniej. Po pięciu latach każda strona opowiada Twoją historię. Niektóre pytania są lekkie i codzienne: co dziś jadłaś i z kim, co cię rozśmieszyło. Inne skłaniają do zatrzymania się: czego chcesz się nauczyć, co jest w tym roku twoją największą dumą. Dziennik sprawdza się jako prezent dla mamy, przyjaciółki albo siostry. Możesz go też podarować sobie.',
    features: [
      '366 pytań, po jednym na każdy dzień roku (także 29 lutego)',
      'Pięć miejsc na odpowiedzi na każdej stronie, rok pod rokiem',
      'Bez dat: zaczynasz w styczniu, w urodziny albo dziś',
      'Strona „Moje pięć lat” na start i podsumowanie każdego roku',
      'Twarda oprawa',
    ],
    coverImage: '/covers/dziennik-na-5-lat.webp',
    coverAspect: '850/1353',
    amazonUrl: 'https://www.amazon.pl/dp/B0HT531KF8',
    featured: false,
    formatInches: '6 × 9 cala',
    hardcover: true,
    pageCount: 376,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/dziennik-na-5-lat/${n}.webp`),
    seo: {
      title: 'Dziennik na 5 lat – jedno pytanie dziennie, 366 pytań',
      description:
        'Dziennik pięcioletni z pytaniem na każdy dzień: 366 pytań i pięć miejsc na odpowiedzi na każdej stronie. Bez dat, w twardej oprawie. Prezent dla mamy, przyjaciółki albo dla siebie.',
      keywords: ['dziennik na 5 lat', 'dziennik pięcioletni', 'jedno pytanie dziennie', 'dziennik z pytaniami', 'prezent dla mamy'],
    },
  },
  {
    slug: 'nasze-100-marzen',
    publishedAt: '2026-11-27',
    author: 'Antonina Pietrzyk',
    title: 'Nasze 100 marzeń',
    subtitle: 'Bucket list dla dwojga',
    detailSubtitle: 'Bucket list dla dwojga · Zaplanujcie, przeżyjcie, zapamiętajcie',
    ageRange: 'Dorośli',
    category: 'planery',
    series: 'planery',
    audience: 'dorosli',
    lang: 'pl',
    description:
      'Każda para ma swoje „kiedyś”. Kiedyś zobaczymy Wenecję. Kiedyś prześpimy noc pod gwiazdami. Kiedyś nauczymy się tańczyć. W tym dzienniku „kiedyś” dostaje datę. Wpisujecie sto wspólnych marzeń, dużych i całkiem małych, a potem spełniacie je w dowolnej kolejności. Każde ma własną stronę: na górze plan (dlaczego tego chcecie? co jest potrzebne, aby to spełnić? do kiedy dajecie sobie na to czas?), dalej hasło „Do dzieła!”, a pod nim miejsce na wspomnienie: datę, najlepszy moment i zdjęcie albo bilet. Brakuje wam pomysłów? W środku czeka ich sto: obejrzeć wschód słońca w górach, wrócić tam, gdzie się poznaliście, zrobić remont i się nie pokłócić. Z każdą zapisaną stroną lista planów zamienia się w historię o was dwojgu. Na ślub, rocznicę, Walentynki albo bez okazji.',
    features: [
      '100 stron na wspólne marzenia, każde z planem i wspomnieniem',
      'Wspólna lista 1–100 do odhaczania',
      '100 gotowych pomysłów na start, od pikniku po zorzę polarną',
      'Ramka na zdjęcie albo bilet przy każdym marzeniu',
      'Twarda oprawa',
    ],
    coverImage: '/covers/nasze-100-marzen.webp',
    coverAspect: '850/1353',
    amazonUrl: 'https://www.amazon.pl/dp/B0HT5513M2',
    featured: false,
    formatInches: '6 × 9 cala',
    hardcover: true,
    pageCount: 110,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/nasze-100-marzen/${n}.webp`),
    seo: {
      title: 'Nasze 100 marzeń – bucket list dla par, prezent na rocznicę',
      description:
        'Dziennik marzeń dla dwojga: 100 stron na wspólne plany i wspomnienia, lista do odhaczania i 100 pomysłów na start. Twarda oprawa. Prezent na ślub, rocznicę albo Walentynki.',
      keywords: ['bucket list dla par', 'dziennik dla par', 'prezent na rocznicę', 'prezent na ślub', '100 marzeń'],
    },
  },
  {
    slug: 'na-marginesie',
    publishedAt: '2026-12-03',
    author: 'Antonina Pietrzyk',
    title: 'Na marginesie',
    subtitle: 'Dziennik czytelniczy',
    detailSubtitle: 'Dziennik czytelniczy · Niech przeczytane książki zostaną z tobą na dłużej',
    ageRange: 'Dorośli',
    category: 'planery',
    series: 'planery',
    audience: 'dorosli',
    lang: 'pl',
    description:
      'Dziennik dla tych, którzy chcą pamiętać przeczytane książki. Jest w nim miejsce na 52 recenzje, każda na rozkładówce: po lewej tytuł, autor, ocena fabuły, postaci i stylu, nastrój i pierwsze zdanie, po prawej miejsce „na marginesie” na myśli, ulubione cytaty i to, komu ją polecić. Do tego półka, na której wpisujesz tytuły na grzbietach, paszport czytelnika z pieczątkami krajów, bingo i Wyzwanie 52 na chwile, gdy brakuje pomysłu na kolejną lekturę, miesięczne podsumowania, listy (do przeczytania, życzeń, pożyczone, serie) i na koniec Książkowe Oscary. Bez dat: wypełnisz go w pół roku albo w trzy lata, we własnym tempie. Prezent dla każdego, kto kocha książki.',
    features: [
      '52 recenzje na rozkładówkach, z miejscem na cytaty i własne myśli',
      'Półka do wpisywania tytułów, paszport czytelnika, bingo i Wyzwanie 52',
      '12 miesięcznych podsumowań i kalendarz codziennego czytania',
      'Listy: do przeczytania, życzeń, pożyczone, serie; Książkowe Oscary',
      'Bez dat, kremowy papier, twarda oprawa',
    ],
    coverImage: '/covers/na-marginesie.webp',
    coverAspect: '850/1283',
    amazonUrl: 'https://www.amazon.pl/dp/B0HTQPD55S',
    featured: false,
    formatInches: '6 × 9 cala',
    hardcover: true,
    pageCount: 166,
    sampleStart: 3,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/na-marginesie/${n}.webp`),
    seo: {
      title: 'Na marginesie – dziennik czytelniczy, 52 recenzje książek',
      description:
        'Dziennik czytelniczy w twardej oprawie: 52 recenzje na rozkładówkach, półka, paszport czytelnika, bingo, Wyzwanie 52 i Książkowe Oscary. Bez dat. Prezent dla mola książkowego.',
      keywords: ['dziennik czytelniczy', 'planer czytelniczy', 'dziennik książkowy', 'prezent dla mola książkowego', 'recenzje książek'],
    },
  },
  {
    slug: 'planer-budzetu-domowego',
    publishedAt: '2026-12-22',
    author: 'Antonina Pietrzyk',
    title: 'Planer budżetu domowego',
    subtitle: 'Plan, wydatki, oszczędności',
    detailSubtitle: '12 miesięcy: plan, wydatki, oszczędności',
    ageRange: 'Dorośli',
    category: 'planery',
    series: 'planery',
    audience: 'dorosli',
    lang: 'pl',
    description:
      'Pieniądze lubią znikać po cichu. Tu zapiszesz, dokąd idą, i zdecydujesz, na co mają zostać. Nie trzeba arkuszy ani aplikacji, wystarczy długopis i kilka minut dziennie. Każdy miesiąc ma osiem stron: plan z dochodami i opłatami stałymi, budżet z podziałem na kategorie, dziennik wydatków na każdy tydzień i podsumowanie. Do tego strony na cały rok: cele finansowe, poduszka finansowa, skarbonki na wakacje, auto czy prezenty, subskrypcje, umowy i spłata długów. Planer nie ma wpisanych dat, więc zaczynasz, kiedy chcesz: w styczniu, po wypłacie albo dziś wieczorem. A jeśli nie wiesz, jak zacząć, na początku czeka przykład wypełnionego miesiąca.',
    features: [
      '12 miesięcy po 8 stron: plan, budżet, dziennik wydatków i podsumowanie',
      'Poduszka finansowa i dziewięć skarbonek celowych',
      'Opłaty stałe i roczne, subskrypcje, umowy i spłata długów',
      'Budżet świąteczny, dwa budżety urlopu i dwie wyprawki szkolne',
      'Bez dat, przykład wypełnionego miesiąca, twarda oprawa',
    ],
    coverImage: '/covers/planer-budzetu-domowego.webp',
    coverAspect: '850/1279',
    amazonUrl: 'https://www.amazon.pl/dp/B0HX9WQ84T',
    featured: false,
    formatInches: '7 × 10 cali',
    hardcover: true,
    pageCount: 138,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/planer-budzetu-domowego/${n}.webp`),
    seo: {
      title: 'Planer budżetu domowego na 12 miesięcy, bez dat',
      description:
        'Planer budżetu domowego w twardej oprawie: plan miesiąca, dziennik wydatków na każdy tydzień, poduszka finansowa, skarbonki i spłata długów. 12 miesięcy, bez dat.',
      keywords: ['planer budżetu domowego', 'budżet domowy', 'planer finansowy', 'zeszyt wydatków', 'kontrola wydatków'],
    },
  },
  {
    slug: 'planer-adhd',
    publishedAt: '2026-12-25',
    author: 'Antonina Pietrzyk',
    title: 'Planer ADHD',
    subtitle: 'Dla głowy pełnej myśli',
    detailSubtitle: 'Dla głowy pełnej myśli · 12 tygodni bez dat',
    ageRange: 'Dorośli',
    category: 'planery',
    series: 'planery',
    audience: 'dorosli',
    lang: 'pl',
    description:
      'Masz mnóstwo myśli i planów, a mało co udaje się skończyć? Ten planer pomaga uporządkować dzień i skupić się na tym, co naprawdę ważne. Każdy dzień ma całą stronę: trzy najważniejsze rzeczy (a na trudny dzień jedna mała), plan z miejscem na to, ile coś zajmie i ile zajęło, zrzut myśli oraz „udało się”, także na drobiazgi. Każdy tydzień zaczyna się od planu i mapy na dwóch sąsiednich stronach, a kończy krótkim przeglądem. Do tego narzędzia na konkretne chwile: rozbijanie zadań na małe kroki, „co najpierw”, menu dopaminowe, plan na dzień, w którym nic nie idzie, sesje skupienia, „zanim kupię” i notatki do wizyt. Nie trzeba go wypełniać w całości ani niczego nadrabiać. Nie ma dat, więc zaczynasz, kiedy chcesz, a po przerwie otwierasz następną wolną stronę. Planer nie zastępuje diagnozy, terapii ani leczenia.',
    features: [
      'Cała strona na każdy dzień: 3 najważniejsze rzeczy, plan z czasem i zrzut myśli',
      'Plan i mapa tygodnia obok siebie, na koniec krótki przegląd',
      '12 małych eksperymentów, co tydzień jeden sposób do wypróbowania',
      'Menu dopaminowe, rozbijanie zadań, sesje skupienia, notatki do wizyt',
      'Bez dat, kremowy papier, twarda oprawa',
    ],
    coverImage: '/covers/planer-adhd.webp',
    coverAspect: '850/1279',
    amazonUrl: 'https://www.amazon.pl/dp/B0HXS5W9JT',
    featured: false,
    formatInches: '7 × 10 cali',
    hardcover: true,
    pageCount: 160,
    sampleStart: 3,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/planer-adhd/${n}.webp`),
    seo: {
      title: 'Planer ADHD dla dorosłych – 12 tygodni, bez dat',
      description:
        'Planer ADHD w twardej oprawie: strona na każdy dzień, 3 najważniejsze rzeczy, zrzut myśli, mapa tygodnia, menu dopaminowe i rozbijanie zadań. 12 tygodni, bez dat.',
      keywords: ['planer ADHD', 'planer dla dorosłych z ADHD', 'organizer ADHD', 'planer bez dat', 'menu dopaminowe'],
    },
  },
  {
    slug: 'planer-nauki',
    publishedAt: '2026-12-28',
    author: 'Antonina Pietrzyk',
    title: 'Planer nauki',
    subtitle: 'Pół roku bez dat',
    detailSubtitle: 'Pół roku bez dat: cele, tygodnie, sprawdziany',
    ageRange: '10+',
    category: 'planery',
    series: 'planery',
    audience: 'dzieci',
    lang: 'pl',
    description:
      'Zadania, sprawdziany i oceny w jednym miejscu, na całe pół roku. Każdy tydzień ma dwie strony: z lewej zadania na każdy dzień i miejsce na termin, z prawej sprawdziany, powtórki, nawyki i jedno krótkie wyzwanie, na przykład „Wytłumacz to Klusce” albo „Telefon za drzwiami”. Przed sprawdzianem przydadzą się karty z tematami i planem na ostatnie 7 dni, a większe prace można rozpisać na kroki z terminami. Na początku jest wypełniony przykładowy tydzień, a czarne zakładki na brzegach stron pomagają szybko znaleźć właściwy miesiąc. Planer nie ma dat, więc można zacząć we wrześniu, w lutym albo w środku semestru. Od 4. klasy podstawówki do matury.',
    features: [
      '6 miesięcy i 26 tygodni: kalendarz, cele, terminy i zadania',
      '26 wyzwań, co tydzień jeden sposób na naukę do wypróbowania',
      '24 karty „przed sprawdzianem” i 28 stron „dzień nauki”',
      'Oceny z miejscem na cel, dwa plany lekcji, projekty i lektury',
      'Bez dat, kremowy papier, twarda oprawa',
    ],
    coverImage: '/covers/planer-nauki.webp',
    coverAspect: '850/1279',
    amazonUrl: 'https://www.amazon.pl/dp/B0HY429PL8',
    featured: false,
    formatInches: '7 × 10 cali',
    hardcover: true,
    pageCount: 144,
    sampleStart: 3,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/planer-nauki/${n}.webp`),
    seo: {
      title: 'Planer nauki dla ucznia – pół roku, bez dat',
      description:
        'Planer nauki w twardej oprawie, od 4. klasy do matury: zadania na każdy dzień, sprawdziany, oceny, powtórki i 26 wyzwań. 26 tygodni, bez dat.',
      keywords: ['planer nauki', 'planer ucznia', 'planer szkolny bez dat', 'organizer szkolny', 'planer dla nastolatka'],
    },
  },
  {
    slug: 'kaligrafia',
    publishedAt: '2026-12-04',
    author: 'Antonina Pietrzyk',
    title: 'Kaligrafia',
    subtitle: 'Ładne pismo dla dorosłych',
    detailSubtitle: 'Ładne pismo dla dorosłych · Zeszyt ćwiczeń: od szlaczków do pięknych zdań',
    ageRange: 'Dorośli',
    category: 'planery',
    series: 'planery',
    audience: 'dorosli',
    lang: 'pl',
    description:
      'Ładne pismo to nie talent, tylko umiejętność. Ten zeszyt uczy ozdobnego pisma kaligraficznego, do kartek z życzeniami, listów, zaproszeń i notesu, krok po kroku: od szlaczków, które rozluźniają dłoń, przez wszystkie małe i wielkie litery, cyfry, trudne połączenia i wyrazy, aż do całych zdań. Każde ćwiczenie ma dwa kroki: najpierw piszesz po śladzie, potem samodzielnie na liniaturze w trzy linie. Na koniec 60 polskich przysłów i 31 fragmentów poezji, od Kochanowskiego i Mickiewicza po Tuwima, oraz strony na własne teksty. Wystarczy kilkanaście minut dziennie.',
    features: [
      'Szlaczki na rozgrzewkę, małe i wielkie litery, cyfry i znaki',
      'Trudne połączenia (ow, br, rz, sz, cz…) i wyrazy na co dzień',
      '60 przysłów i 31 cytatów z polskiej poezji do przepisania',
      'Najpierw po śladzie, potem samodzielnie, na liniaturze w trzy linie',
      'Duży format 8,5 × 11 cala, miejsce na własne teksty',
    ],
    coverImage: '/covers/kaligrafia.webp',
    amazonUrl: 'https://www.amazon.pl/dp/B0HTSRSQBC',
    featured: false,
    formatInches: '8,5 × 11 cala',
    pageCount: 108,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/kaligrafia/${n}.webp`),
    seo: {
      title: 'Kaligrafia – ładne pismo dla dorosłych, zeszyt ćwiczeń',
      description:
        'Zeszyt do kaligrafii dla dorosłych: szlaczki, litery, połączenia i wyrazy, 60 przysłów i 31 cytatów z polskiej poezji. Najpierw po śladzie, potem samodzielnie. Format 8,5 × 11 cala.',
      keywords: ['kaligrafia dla dorosłych', 'ładne pismo', 'zeszyt do kaligrafii', 'nauka pisania ozdobnego', 'ćwiczenia kaligraficzne'],
    },
  },
  {
    slug: 'piec-liter',
    publishedAt: '2026-11-30',
    author: 'Katarzyna Zalewska',
    title: 'Pięć liter',
    subtitle: '204 łamigłówki słowne',
    detailSubtitle: '204 łamigłówki słowne · Zgadnij słowo z cudzych prób',
    ageRange: 'Dorośli',
    category: 'inne',
    series: 'lamiglowki-slowne',
    audience: 'dorosli',
    lang: 'pl',
    description:
      'Jedno słowo, pięć liter. Ktoś już próbował je zgadnąć, teraz Twoja kolej. Przy każdej zagadce są wpisane cudze próby razem ze znakami: litera na czarnym polu stoi na swoim miejscu, na szarym jest w słowie, ale gdzie indziej, a na białym nie ma jej wcale. Z tych wskazówek trzeba wydedukować ukryte słowo i wpisać je w pusty rząd. Wszystkie słowa są polskie, razem z Ą, Ę, Ł, Ó i Ż, a gdy utkniesz, podpowiedź pod zagadką powie, czy szukasz zwierzęcia, rzeczy z domu, czy czegoś z przyrody. Poręczny format zmieści się w torebce i plecaku.',
    features: [
      '204 zagadki: 68 łatwych, 68 średnich i 68 trudnych',
      'Pięć wpisanych prób w zagadkach łatwych i średnich, cztery w trudnych',
      'Polskie słowa z polskimi znakami',
      'Podpowiedź do góry nogami pod każdą zagadką',
      'Alfabet do skreślania liter, zasady i przykład na początek, rozwiązania na końcu',
    ],
    coverImage: '/covers/piec-liter.webp',
    coverAspect: '850/1202', // 145×205 mm: ramka 3:4 ucinała górę i dół
    amazonUrl: 'https://www.amazon.pl/dp/8398452439',
    featured: false,
    formatInches: '5,71 × 8,07 cala',
    pageCount: 108,
    isbn: '978-83-984524-3-4',
    sampleStart: 3,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/piec-liter/${n}.webp`),
    seo: {
      title: 'Pięć liter – 204 łamigłówki: zgadnij pięcioliterowe słowo',
      description:
        'Zgadywanka słowna na papierze: 204 zagadki z pięcioliterowymi polskimi słowami w trzech poziomach, z podpowiedziami i rozwiązaniami. Prezent dla miłośników krzyżówek i gier słownych.',
      keywords: ['łamigłówki słowne', 'zgadywanka słowna', 'pięć liter', 'gry słowne dla dorosłych', 'zagadki językowe'],
    },
  },
  {
    slug: 'tory-kolejowe',
    publishedAt: '2026-12-20',
    author: 'Kasia Zalewska',
    title: 'Tory kolejowe. Zagadki logiczne',
    cardTitle: 'Tory kolejowe',
    subtitle: '168 tras po Polsce',
    detailSubtitle: 'Łamigłówki dla dorosłych · 168 tras po Polsce, od łatwych do trudnych',
    ageRange: 'Dorośli i młodzież',
    category: 'inne',
    series: 'lamiglowki-slowne',
    audience: 'dorosli',
    lang: 'pl',
    description:
      'Dokąd dziś pojedziesz? Z Gdyni na Hel, ze Szczecina do Świnoujścia, z Wrocławia do Zielonej Góry, z Poznania do Kołobrzegu, z Krakowa do Zakopanego. Na każdej planszy trzeba poprowadzić jeden ciągły tor kolejowy od stacji A do stacji B. Liczby przy brzegach mówią, przez ile pól każdego wiersza i każdej kolumny przechodzi tor, a kilka kawałków szyn leży już na swoim miejscu. Reszta to czysta logika. Jedziesz pięcioma prawdziwymi trasami pociągu regionalnego, stacja po stacji, według rozkładu jazdy: każda plansza to odcinek od jednej stacji do następnej. Zaczynasz od krótkich odcinków nad morzem, a kończysz na planszach 10 × 10 w drodze pod Tatry.',
    features: [
      '168 tras na 5 prawdziwych liniach kolejowych, plansze od 6 × 6 do 10 × 10',
      'Przykład rozwiązany krok po kroku i 7 sprytnych sztuczek z rysunkami',
      'Każda podróż zaczyna się listą stacji do odhaczania',
      'Dwie trasy na stronę, nad każdą pasek z postępem podróży',
      'Rozwiązania wszystkich tras na końcu książki',
    ],
    coverImage: '/covers/tory-kolejowe.webp',
    coverAspect: '850/1276', // 6 × 9 cala: ramka 3:4 ucinała górę i dół
    amazonUrl: 'https://www.amazon.pl/dp/B0HWZZJGN4',
    featured: false,
    formatInches: '6 × 9 cala',
    pageCount: 128,
    sampleStart: 4,
    samplePages: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/samples/tory-kolejowe/${n}.webp`),
    seo: {
      title: 'Tory kolejowe – zagadki logiczne: 168 tras po Polsce',
      description:
        'Łamigłówki logiczne dla dorosłych: poprowadź tor kolejowy od stacji do stacji na 168 planszach od 6 × 6 do 10 × 10, według prawdziwych tras pociągów po Polsce. Instrukcja krok po kroku i rozwiązania.',
      keywords: ['tory kolejowe łamigłówki', 'zagadki logiczne dla dorosłych', 'łamigłówki kolejowe', 'prezent dla miłośnika kolei', 'zagadki jak sudoku'],
    },
  },
];

export function getBookBySlug(slug: string): Book | undefined {
  return books.find((book) => book.slug === slug);
}

// Wszystkie wydania językowe książki, łącznie z nią samą; pusta lista, gdy
// książka ma tylko jedno wydanie (hreflang z jednym językiem nic nie wnosi).
export function getEditions(book: Book): Book[] {
  if (!book.edition) {
    return [];
  }
  const editions = books.filter((other) => other.edition === book.edition);
  return editions.length > 1 ? editions : [];
}

// Sekcja „Wyróżnione książki” na stronie głównej mieści dwa rzędy po trzy kafelki.
export const FEATURED_LIMIT = 6;

// Każda wersja językowa strony głównej poleca własne tytuły — inaczej polska
// strona główna pokazywałaby niemieckie książki i odwrotnie.
export function getBestsellers(lang: BookLang): Book[] {
  return books
    .filter((book) => book.bestseller && book.lang === lang && !book.comingSoon)
    .sort((a, b) => (a.bestseller ?? 0) - (b.bestseller ?? 0));
}

export function getFeaturedBooks(lang: BookLang): Book[] {
  return books
    .filter((book) => book.featured && book.lang === lang)
    .slice(0, FEATURED_LIMIT);
}
