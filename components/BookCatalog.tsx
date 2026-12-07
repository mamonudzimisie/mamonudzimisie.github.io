import Link from 'next/link';
import BookCard from '@/components/BookCard';
import BookRow from '@/components/BookRow';
import { BOOK_LANGS, type Book } from '@/data/books';
import { CATALOG_STRINGS, seriesHref, type SiteLang } from '@/lib/catalog-i18n';
import { SERIES, type BookSeries } from '@/data/series';

// Serie łączone w katalogu w jedną sekcję (w danych zostają osobne, bo
// osobne są ich strony i drzwi). Klucz to pierwsza seria grupy — w jej
// miejscu stoi sekcja; pozostałe dostają w niej tylko kotwicę, żeby
// stare linki /books#<seria> dalej trafiały.
// href: strona z całą grupą (tu landing „Sudoku” z obiema seriami).
type MergedSection = { series: BookSeries[]; name: string; description: string; href: string };
const MERGED: Partial<Record<SiteLang, MergedSection[]>> = {
  pl: [
    {
      // Jak drzwi „Sudoku” na stronie głównej; duży druk na początku.
      series: ['sudoku-duzy-druk', 'lamiglowki-logiczne'],
      name: 'Sudoku',
      description:
        'Duży druk dla seniorów (duże cyfry, dwie zagadki na stronę), klasyka w czterech poziomach, sudoku mini i Killer Sudoku.',
      href: '/pl/sudoku',
    },
  ],
};

// Kolejność serii w katalogu: na górze seria z najnowszą książką (najpóźniejsze
// `publishedAt` wśród książek w języku strony; sekcja połączona liczy się jako
// całość), przy remisie kolejność z data/series.ts. Wyjątek: serie z
// CATALOG_LAST stoją zawsze na dole (Kate 2026-12-05: Znajdź słówko się nie
// sprzedaje). Drzwi na stronie głównej zostają w kolejności z data/series.ts.
const CATALOG_LAST: BookSeries[] = ['znajdz-slowko'];

// Katalog bez filtrów: książki w języku strony, pogrupowane w serie
// (data/series.ts) w tej samej kolejności co drzwi na stronie głównej.
// Książki w innych językach są w katalogach pozostałych wersji strony —
// na dole tylko linki do nich. Kotwica #<seria> pozwala linkować do sekcji.
export default function BookCatalog({
  books,
  siteLang = 'pl',
}: {
  books: Book[];
  siteLang?: SiteLang;
}) {
  const t = CATALOG_STRINGS[siteLang];
  const ownBooks = books.filter((book) => book.lang === siteLang);
  const otherLangs = BOOK_LANGS.filter(
    (lang) => lang !== siteLang && books.some((book) => book.lang === lang),
  );

  const newest = (list: Book[]) => list.reduce((max, b) => (b.publishedAt > max ? b.publishedAt : max), '');
  const sections = SERIES.flatMap(({ id, text }, order) => {
    const merged = MERGED[siteLang]?.find((m) => m.series.includes(id));
    // Dalsze serie grupy są już w sekcji pierwszej.
    if (merged && merged.series[0] !== id) return [];
    const ids = merged ? merged.series : [id];
    const inSeries = ids.flatMap((s) => ownBooks.filter((book) => book.series === s));
    if (inSeries.length === 0) return [];
    return [{ id, text, merged, ids, inSeries, order, last: CATALOG_LAST.includes(id), newest: newest(inSeries) }];
  }).sort(
    (a, b) =>
      Number(a.last) - Number(b.last) ||
      b.newest.localeCompare(a.newest) ||
      a.order - b.order,
  );

  return (
    <div>
      <div className="space-y-16 sm:space-y-20">
        {sections.map(({ id, text, merged, ids, inSeries }) => {
          const name = merged ? merged.name : text[siteLang].name;
          const description = merged ? merged.description : text[siteLang].description;
          const href = merged ? merged.href : seriesHref(siteLang, id);
          return (
            <section key={id} id={id} className="scroll-mt-8 border-t border-ink/10 pt-8 sm:pt-10">
              {ids.slice(1).map((other) => (
                <span key={other} id={other} className="block scroll-mt-8" aria-hidden="true" />
              ))}
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                <h2 className="font-display text-2xl font-700 text-navy sm:text-3xl">
                  <Link href={href} className="group inline-flex items-baseline gap-2 transition-colors hover:text-orange-ink">
                    {name}
                    <span aria-hidden="true" className="text-xl text-orange transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </h2>
                <Link
                  href={href}
                  className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink/70 transition-colors hover:text-orange-ink"
                >
                  {t.seriesAll} · {t.seriesCount(inSeries.length)}
                </Link>
              </div>
              <p className="mt-2 max-w-2xl text-ink/70">{description}</p>
              <div className="mt-8 sm:mt-10">
                <BookRow prevLabel={t.rowPrev} nextLabel={t.rowNext}>
                  {inSeries.map((book) => (
                    <div
                      key={book.slug}
                      className={
                        // Gdy seria nie mieści się w wierszu, ostatnia widoczna karta jest ucięta
                        // mniej więcej w połowie: od razu widać, że dalej są następne książki.
                        inSeries.length > 4
                          ? 'w-[calc((100%-1.25rem)/2.4)] shrink-0 snap-start sm:w-[calc((100%-6rem)/3.45)] lg:w-[calc((100%-8rem)/4.45)]'
                          : inSeries.length > 3
                            ? 'w-[calc((100%-1.25rem)/2.4)] shrink-0 snap-start sm:w-[calc((100%-6rem)/3.45)] lg:w-[calc((100%-6rem)/4)]'
                            : inSeries.length > 2
                              ? 'w-[calc((100%-1.25rem)/2.4)] shrink-0 snap-start sm:w-[calc((100%-4rem)/3)] lg:w-[calc((100%-6rem)/4)]'
                              : 'w-[calc(50%-0.625rem)] shrink-0 snap-start sm:w-[calc((100%-4rem)/3)] lg:w-[calc((100%-6rem)/4)]'
                      }
                    >
                      <BookCard book={book} siteLang={siteLang} />
                    </div>
                  ))}
                </BookRow>
              </div>
            </section>
          );
        })}
      </div>

      {otherLangs.length > 0 && (
        <div className="mt-16 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t border-ink/10 pt-8 text-ink/70">
          <span>{t.otherLangs}</span>
          {otherLangs.map((lang) => (
            <Link
              key={lang}
              href={`/${lang}/books`}
              className="font-medium text-navy transition-colors hover:text-orange-ink"
            >
              {t.otherLangLinks[lang]} <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
