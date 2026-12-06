import Link from 'next/link';
import OpenBook from '@/components/OpenBook';
import { getBookBySlug } from '@/data/books';
import type { SiteLang } from '@/lib/catalog-i18n';

export type InsideBookStrings = { eyebrow: string; title: string; text: string; link: string; slug: string };

// „Zajrzyj do środka”: otwarta książka z pierwszą rozkładówką łamigłówek
// zamiast zdjęcia produktu. Stoi na stronach serii Sudoku dużym drukiem.
export default function InsideBook({ lang, inside }: { lang: SiteLang; inside: InsideBookStrings }) {
  const book = getBookBySlug(inside.slug);
  const pages = book?.samplePages;
  if (!book || !pages || pages.length < 5) return null;
  return (
    <div className="mt-20 grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <div>
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-ink/70">
          <span className="h-px w-8 bg-orange" aria-hidden="true" />
          {inside.eyebrow}
        </p>
        <h2 className="mt-4 font-display text-4xl font-700 leading-[1.1] text-navy sm:text-5xl">{inside.title}</h2>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-ink/75">{inside.text}</p>
        <Link
          href={`/${lang}/books/${book.slug}`}
          className="mt-7 inline-flex items-center gap-2 font-medium text-navy transition-colors hover:text-orange-ink"
        >
          {inside.link} <span aria-hidden="true">→</span>
        </Link>
      </div>
      {/* strony 4 i 5 to pierwsza rozkładówka z łamigłówkami */}
      <OpenBook left={pages[3]} right={pages[4]} alt={`${book.title}: ${inside.eyebrow}`} />
    </div>
  );
}
