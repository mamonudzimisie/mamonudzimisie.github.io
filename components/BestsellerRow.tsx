import Link from 'next/link';
import { getBestsellers } from '@/data/books';
import { cardCover } from '@/data/coverCards';
import { bookHref, CATALOG_STRINGS, type SiteLang } from '@/lib/catalog-i18n';

const TITLE: Record<SiteLang, string> = {
  pl: 'Najchętniej kupowane',
  de: 'Am beliebtesten',
  en: 'Reader favourites',
};

// Najlepiej sprzedające się książki na stronie głównej, nad drzwiami do serii
// (Kate, 2026-12-23). Półka w kolorach łuku z góry strony: okładki równej
// wysokości stoją na wspólnej linii, pod nimi miejsce i tytuł. Bez znaczka —
// „bestseller” mówi już nagłówek. Bez bestsellerów w danym języku sekcji nie ma.
export default function BestsellerRow({ lang }: { lang: SiteLang }) {
  const books = getBestsellers(lang);
  if (books.length === 0) return null;
  const t = CATALOG_STRINGS[lang];
  return (
    <section className="px-4 pt-10 sm:px-6 sm:pt-14">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl bg-[linear-gradient(120deg,#FBE6DA_0%,#F8EBCF_50%,#E3EEE0_100%)] py-9 sm:py-12">
        <h2 className="px-6 font-display text-3xl font-700 text-navy sm:px-10 sm:text-4xl">{TITLE[lang]}</h2>
        {/* Poniżej lg półka przewija się w bok; ucięta okładka pokazuje, że jest dalej. */}
        <ol className="no-scrollbar mt-8 flex snap-x scroll-px-3 overflow-x-auto px-3 pt-2 sm:px-7 lg:grid lg:grid-cols-5 lg:overflow-visible">
          {books.map((book, index) => {
            const title = book.cardTitle ?? book.title;
            return (
              <li key={book.slug} className="shrink-0 snap-start">
                <Link href={bookHref(book, lang)} className="group block w-[10.5rem] sm:w-[13rem] lg:w-full">
                  <span className="flex justify-center border-b-2 border-navy/20 px-3">
                    <span className="relative block transition duration-300 ease-out group-hover:-translate-y-1.5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        {...cardCover(book.coverImage)}
                        sizes="(min-width: 640px) 185px, 145px"
                        alt={t.card.coverAlt(title)}
                        loading="lazy"
                        className="block h-[11.5rem] w-auto max-w-none rounded-[1px_4px_0_0] shadow-[0_1px_2px_rgba(31,42,72,0.15),8px_4px_20px_-6px_rgba(31,42,72,0.4)] sm:h-[14.5rem]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-[5%] bg-gradient-to-r from-black/20 via-white/15 to-transparent"
                      />
                    </span>
                  </span>
                  <span className="flex items-start gap-3 px-3 pt-4 sm:px-4">
                    <span aria-hidden="true" className="font-display text-4xl italic leading-[0.9] text-orange sm:text-5xl sm:leading-[0.85]">
                      {index + 1}
                    </span>
                    <span className="font-display text-base font-700 leading-snug text-navy transition-colors group-hover:text-orange-ink sm:text-lg sm:leading-snug">
                      {title}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
