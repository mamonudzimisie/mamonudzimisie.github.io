import type { Metadata } from 'next';
import Link from 'next/link';
import BookCard from '@/components/BookCard';
import { books, type Book } from '@/data/books';
import { SERIES, type BookSeries } from '@/data/series';
import { CATALOG_STRINGS, seriesHasLanding, seriesHref, type SiteLang } from '@/lib/catalog-i18n';
import { socialMetadata } from '@/lib/og';
import { SITE_URL } from '@/lib/site';
import { pageTitle } from '@/lib/seo';

// Podstrona serii: wszystkie książki serii w języku strony, pełną siatką.
// Prowadzi do niej nazwa serii w katalogu (tam seria to jeden przewijany wiersz).

export function seriesBooks(lang: SiteLang, id: BookSeries): Book[] {
  return books.filter((book) => book.lang === lang && book.series === id);
}

// Strona powstaje tylko dla serii, która ma w tym języku choć jedną książkę
// i nie ma strony docelowej pod tym samym adresem (patrz seriesHasLanding).
export function seriesStaticParams(lang: SiteLang) {
  return SERIES.filter(({ id }) => seriesBooks(lang, id).length > 0 && !seriesHasLanding(lang, id)).map(({ id }) => ({ id }));
}

function findSeries(id: string) {
  return SERIES.find((series) => series.id === id);
}

export function seriesMetadata(lang: SiteLang, id: string): Metadata {
  const series = findSeries(id);
  if (!series) return {};
  const { name, description } = series.text[lang];
  const title = CATALOG_STRINGS[lang].seriesSeoTitle(name);
  const url = `${SITE_URL}${seriesHref(lang, id)}`;
  return {
    title: pageTitle(title),
    description,
    alternates: { canonical: url },
    ...socialMetadata({ lang, title: `${title} | ZALKA BOOKS`, description, url }),
  };
}

export default function SeriesPage({ lang, id }: { lang: SiteLang; id: string }) {
  const series = findSeries(id);
  if (!series) return null;
  const t = CATALOG_STRINGS[lang];
  const { name, description } = series.text[lang];
  const list = seriesBooks(lang, series.id);
  return (
    <section className="px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <Link href={`/${lang}/books`} className="text-sm font-medium text-navy transition-colors hover:text-orange-ink">
          <span aria-hidden="true">←</span> {t.seriesBack}
        </Link>
        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-orange-ink">
          {t.seriesLabel} · {t.seriesCount(list.length)}
        </p>
        <h1 className="mt-3 font-display text-3xl font-800 text-navy sm:text-4xl">{name}</h1>
        <p className="mt-3 max-w-2xl text-ink/70">{description}</p>
        <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-16 lg:grid-cols-4">
          {list.map((book) => (
            <BookCard key={book.slug} book={book} siteLang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
}
