import Link from 'next/link';
import BookRow from '@/components/BookRow';
import { getBestsellers } from '@/data/books';
import { cardCover } from '@/data/coverCards';
import { bookHref, CATALOG_STRINGS, type SiteLang } from '@/lib/catalog-i18n';

const TITLE: Record<SiteLang, string> = {
  pl: 'Najchętniej kupowane',
  de: 'Am beliebtesten',
  en: 'Reader favourites',
};

// Najlepiej sprzedające się książki na stronie głównej, nad drzwiami do serii
// (Kate, 2026-12-23). Same okładki z podpisem, bez ramek i bez znaczka —
// „bestseller” mówi już nagłówek. Bez bestsellerów w danym języku sekcji nie ma.
export default function BestsellerRow({ lang }: { lang: SiteLang }) {
  const books = getBestsellers(lang);
  if (books.length === 0) return null;
  const t = CATALOG_STRINGS[lang];
  return (
    <section className="px-4 pt-12 sm:px-6 sm:pt-16">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-3xl font-700 text-navy sm:text-4xl">{TITLE[lang]}</h2>
        <div className="mt-8">
          <BookRow prevLabel={t.rowPrev} nextLabel={t.rowNext}>
            {books.map((book) => {
              const title = book.cardTitle ?? book.title;
              return (
                <Link
                  key={book.slug}
                  href={bookHref(book, lang)}
                  className="group block w-[calc((100%-1.25rem)/2.4)] shrink-0 snap-start text-center sm:w-[calc((100%-6rem)/3.45)] lg:w-[calc((100%-8rem)/5)]"
                >
                  <span className="flex h-[12.5rem] items-end justify-center sm:h-[15rem] lg:h-[17rem]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      {...cardCover(book.coverImage)}
                      sizes="(min-width: 1024px) 210px, (min-width: 640px) 185px, 155px"
                      alt={t.card.coverAlt(title)}
                      loading="lazy"
                      className="block h-auto max-h-[12.5rem] w-auto max-w-full rounded-[1px_4px_4px_1px] shadow-[0_1px_2px_rgba(31,42,72,0.12),0_14px_26px_-10px_rgba(31,42,72,0.32)] transition duration-300 ease-out group-hover:-translate-y-1.5 sm:max-h-[15rem] lg:max-h-[17rem]"
                    />
                  </span>
                  <span className="mt-5 block font-display text-lg font-700 leading-snug text-navy transition-colors group-hover:text-orange-ink">
                    {title}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-ink/70">{book.subtitle}</span>
                </Link>
              );
            })}
          </BookRow>
        </div>
      </div>
    </section>
  );
}
