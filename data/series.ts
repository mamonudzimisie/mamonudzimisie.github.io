import type { SiteLang } from '@/lib/catalog-i18n';

// Serie książek — katalog grupuje książki w sekcje w tej kolejności
// (tej samej co drzwi na stronie głównej, components/SeriesDoors.tsx).
// Nazwa i opis są w języku strony (nie książki): seria „Sudoku dużym
// drukiem” obejmuje wydania PL, DE i EN.
export type BookSeries =
  | 'znajdz-slowko'
  | 'klub-madrych-kapibar'
  | 'meine-ersten-wortsuchratsel'
  | 'wykreslanki-jezykowe'
  | 'wykreslanki-tematyczne'
  | 'sudoku-duzy-druk'
  | 'lamiglowki-logiczne'
  | 'nonogramy'
  | 'lamiglowki-slowne'
  | 'spanish-word-search'
  | 'planery'
  | 'handschrift';

type SeriesText = { name: string; description: string };

export const SERIES: { id: BookSeries; text: Record<SiteLang, SeriesText> }[] = [
  {
    id: 'znajdz-slowko',
    text: {
      pl: { name: 'Znajdź słówko!', description: 'Wykreślanki po polsku dla dzieci — pięć poziomów od 5 do 13 lat i wydanie świąteczne.' },
      de: { name: 'Znajdź słówko!', description: 'Polnische Suchrätsel für Kinder — fünf Stufen von 5 bis 13 Jahren.' },
      en: { name: 'Znajdź słówko!', description: 'Polish word searches for kids — five levels from age 5 to 13.' },
    },
  },
  {
    id: 'klub-madrych-kapibar',
    text: {
      pl: { name: 'Klub Mądrych Kapibar', description: 'Kolorowe łamigłówki dla dzieci z kapibarami w roli przewodników — na początek sudoku od 5 lat.' },
      de: { name: 'Klub Mądrych Kapibar', description: 'Bunte polnische Rätselbücher für Kinder mit Capybaras als Begleitern — zum Start Sudoku ab 5 Jahren.' },
      en: { name: 'Klub Mądrych Kapibar', description: 'Colourful Polish puzzle books for kids, guided by capybaras — starting with sudoku from age 5.' },
    },
  },
  {
    id: 'meine-ersten-wortsuchratsel',
    text: {
      pl: { name: 'Meine ersten Wortsuchrätsel', description: 'Pierwsze wykreślanki po niemiecku dla dzieci 5–7 lat, z obrazkami do kolorowania.' },
      de: { name: 'Meine ersten Wortsuchrätsel', description: 'Die ersten Suchrätsel für Kinder von 5 bis 7 Jahren — mit Bildern zum Ausmalen.' },
      en: { name: 'Meine ersten Wortsuchrätsel', description: 'First German word searches for kids aged 5–7, with pictures to colour.' },
    },
  },
  {
    id: 'sudoku-duzy-druk',
    text: {
      pl: { name: 'Sudoku dużym drukiem', description: 'Duże cyfry i wyraźne kratki, dwie zagadki na stronę — od rozgrzewki po bardzo trudne.' },
      de: { name: 'Sudoku Großdruck', description: 'Große Ziffern und klare Kästchen, zwei Rätsel pro Seite — vom Einstieg bis sehr schwer.' },
      en: { name: 'Large Print Sudoku', description: 'Big digits and clear grids, two puzzles per page — from warm-up to very hard.' },
    },
  },
  {
    id: 'lamiglowki-logiczne',
    text: {
      pl: { name: 'Sudoku i warianty', description: 'Klasyczne sudoku, Killer Sudoku i inne łamigłówki liczbowe dla tych, którzy lubią policzyć.' },
      de: { name: 'Sudoku & Varianten', description: 'Klassisches Sudoku, Killer-Sudoku und andere Zahlenrätsel für alle, die gern rechnen.' },
      en: { name: 'Sudoku & variants', description: 'Classic sudoku, Killer Sudoku, Kakuro and other number puzzles for those who like numbers.' },
    },
  },
  {
    id: 'nonogramy',
    text: {
      pl: { name: 'Nonogramy. Zakodowane obrazki', description: 'Obrazki logiczne: liczby przy wierszach i kolumnach mówią, które kratki zamalować, a z siatki wyłania się rysunek.' },
      de: { name: 'Nonogramy. Zakodowane obrazki', description: 'Polnische Nonogramme (Logicals mit Bildern): Die Zahlen verraten, welche Kästchen auszumalen sind.' },
      en: { name: 'Nonogramy. Zakodowane obrazki', description: 'Polish nonograms (picture logic puzzles): the numbers tell you which squares to fill in to reveal a picture.' },
    },
  },
  {
    id: 'lamiglowki-slowne',
    text: {
      pl: { name: 'Łamigłówki', description: 'Łamigłówki dla dorosłych: zgadnij pięcioliterowe słowo z cudzych prób albo poprowadź tor kolejowy przez prawdziwe trasy po Polsce.' },
      de: { name: 'Łamigłówki', description: 'Polnische Rätselbücher für Erwachsene: ein Wort aus fünf Buchstaben erraten oder Bahngleise über echte Strecken durch Polen legen.' },
      en: { name: 'Łamigłówki', description: 'Polish puzzle books for adults: guess the five-letter word from someone else’s tries, or lay railway tracks along real routes across Poland.' },
    },
  },
  {
    id: 'spanish-word-search',
    text: {
      pl: { name: 'Spanish Word Search', description: 'Wykreślanki do nauki hiszpańskiego dla osób anglojęzycznych — słownictwo i czasowniki w trzech tomach.' },
      de: { name: 'Spanish Word Search', description: 'Suchrätsel zum Spanischlernen für Englischsprachige — Wortschatz und Verben in drei Bänden.' },
      en: { name: 'Spanish Word Search', description: 'Learn Spanish the fun way: vocabulary and verbs in three volumes, with English translations.' },
    },
  },
  {
    id: 'wykreslanki-jezykowe',
    text: {
      pl: { name: 'Nauka języków obcych', description: 'Wykreślanki ze słówkami i zwrotami z hiszpańskiego, angielskiego i niemieckiego oraz zeszyt do nauki japońskiego pisma.' },
      de: { name: 'Znajdź, zakreśl, zapamiętaj', description: 'Sprachen lernen für Polnischsprachige: Suchrätsel mit spanischen, englischen und deutschen Vokabeln und ein Übungsheft für die japanische Schrift.' },
      en: { name: 'Znajdź, zakreśl, zapamiętaj', description: 'Language books for Polish speakers: word searches with Spanish, English and German vocabulary, and a workbook for Japanese writing.' },
    },
  },
  {
    id: 'wykreslanki-tematyczne',
    text: {
      pl: { name: 'Wykreślanki tematyczne', description: 'Wykreślanki dla dorosłych wokół jednego tematu: PRL, wędkarstwo, świat babci i polskie góry.' },
      de: { name: 'Themen-Suchrätsel', description: 'Suchrätsel für Erwachsene rund um ein Thema — zum Beispiel Weihnachten im Großdruck.' },
      en: { name: 'Themed word searches', description: 'Word searches for adults built around one theme — Christmas in large print (German) and the Polish mountains (Polish).' },
    },
  },
  {
    id: 'planery',
    text: {
      pl: { name: 'Planery i dzienniki', description: 'Do wypełniania własną ręką: na pięć lat wspomnień, na sto wspólnych marzeń, na przeczytane książki, na domowy budżet, na głowę pełną myśli, na pół roku nauki, a także zeszyt do ładnego pisma.' },
      de: { name: 'Planery i dzienniki', description: 'Polnische Ausfüll-Tagebücher: fünf Jahre Erinnerungen, hundert gemeinsame Träume, ein Lesetagebuch, ein Haushaltsplaner, ein ADHS-Planer, ein Lernplaner und ein Kalligrafie-Übungsheft.' },
      en: { name: 'Planery i dzienniki', description: 'Polish fill-in journals: five years of memories, a hundred shared dreams, a reading journal, a household budget planner, an ADHD planner, a study planner and a calligraphy workbook.' },
    },
  },
  {
    id: 'handschrift',
    text: {
      pl: { name: 'Schreiben & Handschrift', description: 'Niemieckie zeszyty do nauki pisma dla dorosłych — na początek Sütterlin, dawne pismo szkolne z listów dziadków.' },
      de: { name: 'Schreiben & Handschrift', description: 'Übungshefte für Erwachsene — zum Start Sütterlin, die alte Schulschrift aus den Briefen der Großeltern.' },
      en: { name: 'Schreiben & Handschrift', description: 'German handwriting workbooks for adults — starting with Sütterlin, the old school script found in grandparents’ letters.' },
    },
  },
];

export function seriesText(id: BookSeries, lang: SiteLang): SeriesText {
  return SERIES.find((s) => s.id === id)!.text[lang];
}
