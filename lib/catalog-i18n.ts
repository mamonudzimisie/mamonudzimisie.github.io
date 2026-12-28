import {
  AGE_GROUPS,
  type Book,
  CATEGORY_LABELS,
  type BookCategory,
  type BookLang,
} from '@/data/books';
import { landings } from '@/data/landings';

// Języki, w których istnieje wersja strony (a więc i tłumaczenia interfejsu
// katalogu). Książki mogą być w szerszym zbiorze języków — patrz BOOK_LANGS.
export type SiteLang = 'pl' | 'de' | 'en';

type AgeGroup = (typeof AGE_GROUPS)[number];

export type CatalogStrings = {
  ageLabels: Record<AgeGroup, string>;
  categoryLabels: Record<BookCategory, string>;
  langNames: Record<BookLang, string>;
  // Stopka katalogu: linki do katalogów w pozostałych językach.
  otherLangs: string;
  otherLangLinks: Record<BookLang, string>;
  seriesCount: (n: number) => string;
  seriesLabel: string;
  // Wiersz serii w katalogu (przewijany w bok) i podstrona serii.
  rowPrev: string;
  rowNext: string;
  seriesAll: string;
  seriesBack: string;
  seriesSeoTitle: (name: string) => string;
  card: {
    coverAlt: (title: string) => string;
    comingSoon: string;
    bestseller: string;
    details: string;
    buy: string;
  };
  detail: {
    language: string;
    format: string;
    formatNote: string;
    formatNoteHardcover: string;
    formatNoteSmall: string;
    volume: string;
    pages: (count: number) => string;
    binding: string;
    bindingHardcover: string;
    comingSoon: string;
    lookInside: string;
    samplePage: (n: number, total: number) => string;
    samplePages: (a: number, b: number, total: number) => string;
    sampleZoom: string;
    sampleBack: string;
    sampleClose: string;
    samplePrev: string;
    sampleNext: string;
    sampleHint: string;
    backToCatalog: string;
    forWhom: string;
    easierLevel: string;
    harderLevel: string;
    foreignLanguageNote: (langName: string) => string;
  };
};

export const CATALOG_STRINGS: Record<SiteLang, CatalogStrings> = {
  pl: {
    ageLabels: {
      '3–4 lata': '3–4 lata',
      '5–6 lat': '5–6 lat',
      '6–7 lat': '6–7 lat',
      '7–9 lat': '7–9 lat',
      '10+': '10+',
      '13+': '13+',
      'Dorośli': 'Dorośli',
    },
    categoryLabels: CATEGORY_LABELS,
    langNames: {
      pl: 'polski',
      de: 'niemiecki',
      en: 'angielski',
    },
    otherLangs: 'Mamy też książki w innych językach:',
    otherLangLinks: { pl: 'po polsku', de: 'po niemiecku', en: 'po angielsku' },
    seriesCount: (n) => `${n} ${n === 1 ? 'książka' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'książki' : 'książek'}`,
    seriesLabel: 'Seria',
    rowPrev: 'Poprzednie książki',
    rowNext: 'Następne książki',
    seriesAll: 'Cała seria',
    seriesBack: 'Katalog książek',
    seriesSeoTitle: (name) => `${name} — wszystkie książki z serii`,
    card: {
      coverAlt: (title) => `Okładka książki ${title}`,
      comingSoon: 'Wkrótce',
      bestseller: 'Nasz bestseller',
      details: 'Zobacz szczegóły',
      buy: 'Kup na Amazon',
    },
    detail: {
      language: 'Język',
      format: 'Format',
      formatNote: 'zbliżony do A4',
      formatNoteHardcover: 'zbliżony do A4',
      formatNoteSmall: 'zbliżony do A5',
      volume: 'Objętość',
      pages: (count) => `${count} stron`,
      binding: 'Miękka oprawa',
      bindingHardcover: 'Twarda oprawa',
      comingSoon: 'Ta książka wkrótce się pojawi',
      lookInside: 'Zajrzyj do środka',
      samplePage: (n, total) => `Strona ${n} z ${total}`,
      samplePages: (a, b, total) => `Strony ${a}–${b} z ${total}`,
      sampleZoom: 'Powiększ stronę',
      sampleBack: 'Wróć do książki',
      sampleClose: 'Zamknij',
      samplePrev: 'Poprzednia strona',
      sampleNext: 'Następna strona',
      sampleHint: 'Kliknij stronę, żeby ją powiększyć.',
      backToCatalog: '← Wróć do katalogu',
      forWhom: 'Dla kogo jest ta książka?',
      easierLevel: 'Łatwiejszy poziom',
      harderLevel: 'Trudniejszy poziom',
      foreignLanguageNote: (langName) =>
        `Uwaga: ta książka jest w języku ${langName} — zagadki i instrukcje w środku nie są po polsku.`,
    },
  },
  de: {
    ageLabels: {
      '3–4 lata': '3–4 Jahre',
      '5–6 lat': '5–6 Jahre',
      '6–7 lat': '6–7 Jahre',
      '7–9 lat': '7–9 Jahre',
      '10+': '10+',
      '13+': '13+',
      'Dorośli': 'Erwachsene',
    },
    categoryLabels: {
      wykreslanki: 'Wortsuchrätsel',
      sudoku: 'Sudoku',
      labirynty: 'Labyrinthe',
      kolorowanki: 'Malbücher',
      'laczenie-kropek': 'Punkte verbinden',
      'nauka-jezykow': 'Sprachen lernen',
      'obrazki-logiczne': 'Nonogramme',
      planery: 'Planer & Tagebücher',
      pismo: 'Schreiben & Handschrift',
      inne: 'Rätsel',
    },
    langNames: {
      pl: 'Polnisch',
      de: 'Deutsch',
      en: 'Englisch',
    },
    otherLangs: 'Wir haben auch Bücher in anderen Sprachen:',
    otherLangLinks: { pl: 'auf Polnisch', de: 'auf Deutsch', en: 'auf Englisch' },
    seriesCount: (n) => `${n} ${n === 1 ? 'Buch' : 'Bücher'}`,
    seriesLabel: 'Reihe',
    rowPrev: 'Vorherige Bücher',
    rowNext: 'Weitere Bücher',
    seriesAll: 'Ganze Reihe',
    seriesBack: 'Bücherkatalog',
    seriesSeoTitle: (name) => `${name} — alle Bücher der Reihe`,
    card: {
      coverAlt: (title) => `Buchcover ${title}`,
      comingSoon: 'Bald',
      bestseller: 'Unser Bestseller',
      details: 'Details ansehen',
      buy: 'Bei Amazon kaufen',
    },
    detail: {
      language: 'Sprache',
      format: 'Format',
      formatNote: 'ähnlich A4',
      formatNoteHardcover: 'ähnlich A4',
      formatNoteSmall: 'ähnlich A5',
      volume: 'Umfang',
      pages: (count) => `${count} Seiten`,
      binding: 'Softcover',
      bindingHardcover: 'Hardcover',
      comingSoon: 'Dieses Buch erscheint bald',
      lookInside: 'Blick ins Buch',
      samplePage: (n, total) => `Seite ${n} von ${total}`,
      samplePages: (a, b, total) => `Seiten ${a}–${b} von ${total}`,
      sampleZoom: 'Seite vergrößern',
      sampleBack: 'Zurück zum Buch',
      sampleClose: 'Schließen',
      samplePrev: 'Vorherige Seite',
      sampleNext: 'Nächste Seite',
      sampleHint: 'Klicken Sie auf eine Seite, um sie zu vergrößern.',
      backToCatalog: '← Zurück zum Katalog',
      forWhom: 'Für wen ist dieses Buch?',
      easierLevel: 'Leichtere Stufe',
      harderLevel: 'Schwierigere Stufe',
      foreignLanguageNote: (langName) =>
        `Hinweis: Dieses Buch ist auf ${langName} — Rätsel und Anleitungen im Inneren sind nicht auf Deutsch.`,
    },
  },
  en: {
    ageLabels: {
      '3–4 lata': '3–4 years',
      '5–6 lat': '5–6 years',
      '6–7 lat': '6–7 years',
      '7–9 lat': '7–9 years',
      '10+': '10+',
      '13+': '13+',
      'Dorośli': 'Adults',
    },
    categoryLabels: {
      wykreslanki: 'Word search',
      sudoku: 'Sudoku',
      labirynty: 'Mazes',
      kolorowanki: 'Colouring books',
      'laczenie-kropek': 'Dot to dot',
      'nauka-jezykow': 'Language learning',
      'obrazki-logiczne': 'Nonograms',
      planery: 'Planners & journals',
      pismo: 'Handwriting',
      inne: 'Puzzles',
    },
    langNames: {
      pl: 'Polish',
      de: 'German',
      en: 'English',
    },
    otherLangs: 'We also have books in other languages:',
    otherLangLinks: { pl: 'in Polish', de: 'in German', en: 'in English' },
    seriesCount: (n) => `${n} ${n === 1 ? 'book' : 'books'}`,
    seriesLabel: 'Series',
    rowPrev: 'Previous books',
    rowNext: 'More books',
    seriesAll: 'Whole series',
    seriesBack: 'Book catalogue',
    seriesSeoTitle: (name) => `${name} — all books in the series`,
    card: {
      coverAlt: (title) => `Book cover: ${title}`,
      comingSoon: 'Soon',
      bestseller: 'Our bestseller',
      details: 'See details',
      buy: 'Buy on Amazon',
    },
    detail: {
      language: 'Language',
      format: 'Format',
      formatNote: 'US Letter, close to A4',
      formatNoteHardcover: 'close to A4',
      formatNoteSmall: 'close to A5',
      volume: 'Length',
      pages: (count) => `${count} pages`,
      binding: 'Paperback',
      bindingHardcover: 'Hardcover',
      comingSoon: 'This book is coming soon',
      lookInside: 'Look inside',
      samplePage: (n, total) => `Page ${n} of ${total}`,
      samplePages: (a, b, total) => `Pages ${a}–${b} of ${total}`,
      sampleZoom: 'Enlarge page',
      sampleBack: 'Back to the book',
      sampleClose: 'Close',
      samplePrev: 'Previous page',
      sampleNext: 'Next page',
      sampleHint: 'Click a page to enlarge it.',
      backToCatalog: '← Back to all books',
      forWhom: 'Who is this book for?',
      easierLevel: 'Easier level',
      harderLevel: 'Harder level',
      foreignLanguageNote: (langName) =>
        `Note: this book is in ${langName} — the puzzles and instructions inside are not in English.`,
    },
  },
};

// Sekcje, w których istnieją strony szczegółów książek. Każda książka ma
// stronę w obu sekcjach — interfejs nigdy nie „przeskakuje" na inny język niż
// ten, w którym użytkownik przegląda katalog. Za duplikaty w wyszukiwarce
// odpowiada sam canonical do canonicalSection(), bez noindex — Google radzi
// nie łączyć obu sygnałów na jednej stronie.
const DETAIL_SECTIONS: SiteLang[] = ['pl', 'de', 'en'];
const FALLBACK_SECTION: SiteLang = 'pl';

// Link ze strony w danej sekcji prowadzi do szczegółów w tej samej sekcji.
export function bookHref(book: Book, siteLang: SiteLang): string {
  const section = DETAIL_SECTIONS.includes(siteLang) ? siteLang : FALLBACK_SECTION;
  return `/${section}/books/${book.slug}`;
}

// Wersja, którą chcemy widzieć w indeksie Google: ta zgodna z językiem samej
// książki. Polski tytuł jest kanoniczny na /pl, niemiecki na /de.
export function canonicalSection(book: Book): SiteLang {
  return DETAIL_SECTIONS.includes(book.lang as SiteLang)
    ? (book.lang as SiteLang)
    : FALLBACK_SECTION;
}

export function canonicalBookHref(book: Book): string {
  return `/${canonicalSection(book)}/books/${book.slug}`;
}

// Pozostałe sekcje istnieją dla użytkownika, a robota odsyła z nich canonical —
// inaczej ten sam opis konkurowałby sam ze sobą pod dwoma adresami.
export function shouldIndexDetail(book: Book, siteLang: SiteLang): boolean {
  return canonicalSection(book) === siteLang;
}

// Podstrona serii: /pl/seria/<id>, /de/serie/<id>, /en/series/<id>.
export const SERIES_SEGMENT: Record<SiteLang, string> = { pl: 'seria', de: 'serie', en: 'series' };

// Seria z ręcznie pisaną stroną docelową o tym samym adresie (/pl/planery,
// /pl/wykreslanki-tematyczne…) nie ma osobnej podstrony /seria/<id>: dwie strony
// z tymi samymi książkami konkurowały ze sobą (Kate, 2026-12-06). Stary adres
// przekierowuje scripts/add-redirects.js.
export function seriesHasLanding(lang: SiteLang, id: string): boolean {
  return landings.some((landing) => landing.lang === lang && landing.slug === id);
}

export function seriesHref(lang: SiteLang, id: string): string {
  if (seriesHasLanding(lang, id)) return `/${lang}/${id}`;
  return `/${lang}/${SERIES_SEGMENT[lang]}/${id}`;
}
