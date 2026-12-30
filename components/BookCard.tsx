import Link from 'next/link';
import { LANG_LABELS, type Book } from '@/data/books';
import { cardCover } from '@/data/coverCards';
import { bookHref, CATALOG_STRINGS, type SiteLang } from '@/lib/catalog-i18n';

export default function BookCard({
  book,
  siteLang = 'pl',
}: {
  book: Book;
  siteLang?: SiteLang;
}) {
  const t = CATALOG_STRINGS[siteLang];
  const cover = cardCover(book.coverImage);
  const href = bookHref(book, siteLang);
  const title = book.cardTitle ?? book.title;

  // Jak u wydawnictw (Taschen, Dwie Siostry): okładka stoi wprost na tle
  // strony, z cieniem i grzbietem, wyrównana do wspólnej dolnej linii; pod nią
  // krótki, wyśrodkowany podpis. Jeden główny link (szczegóły) i dyskretny
  // link do Amazona — bez ściany przycisków w katalogu.
  const age = t.ageLabels[book.ageRange as keyof typeof t.ageLabels] ?? book.ageRange;
  const meta = [
    t.categoryLabels[book.category],
    age,
    book.hardcover ? t.detail.bindingHardcover : null,
    book.lang !== siteLang ? LANG_LABELS[book.lang] : null,
  ].filter(Boolean);

  return (
    <article className="group flex flex-col text-center">
      <Link href={href} className="relative flex h-[12.5rem] items-end justify-center sm:h-[15rem] lg:h-[17rem]">
        {/* Okładka mieści się w polu w obu wymiarach z zachowaniem proporcji:
            przy h-full + object-contain szeroka okładka (8,5×11") w wąskiej
            karcie na telefonie dostawała puste pasy nad i pod sobą. */}
        {/* Szerokość wyliczona z proporcji okładki (--r) rezerwuje miejsce, zanim
            obrazek się wczyta; przy w-auto karta miała do tego czasu 0 px. */}
        <span
          style={cover.width ? ({ '--r': cover.width / cover.height } as React.CSSProperties) : undefined}
          className={`relative block transition duration-300 ease-out group-hover:-translate-y-1.5 ${
            cover.width
              ? 'w-[min(100%,calc(12.5rem*var(--r)))] sm:w-[min(100%,calc(15rem*var(--r)))] lg:w-[min(100%,calc(17rem*var(--r)))]'
              : 'max-w-full'
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            {...cover}
            // Karta ma najwyżej ~210 px szerokości (max-h 17rem), na telefonie ~155 px.
            sizes="(min-width: 1024px) 210px, (min-width: 640px) 185px, 155px"
            alt={t.card.coverAlt(title)}
            loading="lazy"
            className={`block h-auto ${cover.width ? 'w-full' : 'max-h-[12.5rem] w-auto max-w-full sm:max-h-[15rem] lg:max-h-[17rem]'} rounded-[1px_4px_4px_1px] shadow-[0_1px_2px_rgba(31,42,72,0.12),0_14px_26px_-10px_rgba(31,42,72,0.32)] transition-shadow duration-300 group-hover:shadow-[0_1px_2px_rgba(31,42,72,0.12),0_22px_34px_-12px_rgba(31,42,72,0.38)]`}
          />
          {/* grzbiet: cień i odblask przy lewej krawędzi */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-[5%] rounded-l-[1px] bg-gradient-to-r from-black/20 via-white/15 to-transparent"
          />
        </span>
      </Link>
      <div className="flex flex-1 flex-col items-center pt-5">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ink/70 sm:text-[0.7rem]">
          {meta.join(' · ')}
        </p>
        <h3 className="mt-1.5 font-display text-lg font-700 leading-snug text-navy sm:text-xl">
          <Link href={href} className="transition-colors hover:text-orange-ink">
            {title}
          </Link>
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-ink/70">{book.subtitle}</p>
        {book.bestseller && (
          <p className="mt-2.5 rounded-full bg-orange-light px-3 py-0.5 text-sm font-medium text-orange-ink">
            {t.card.bestseller}
          </p>
        )}
        <div className="mt-auto flex flex-wrap items-center justify-center gap-x-4 gap-y-1 pt-3 text-sm font-medium">
          <Link href={href} className="text-navy transition-colors hover:text-orange-ink">
            {t.card.details} <span aria-hidden="true">→</span>
          </Link>
          {/* „Wkrótce” w miejscu linku „Kup” — na okładce napis zlewał się z tytułem. */}
          {book.comingSoon && (
            <span className="rounded-full bg-orange-light px-3 py-0.5 text-orange-ink">{t.card.comingSoon}</span>
          )}
          {!book.comingSoon && (
            <a
              href={book.amazonUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="hidden text-orange-ink underline decoration-orange-ink/30 underline-offset-4 transition hover:decoration-orange-ink sm:inline"
            >
              {t.card.buy}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
