'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Flipbook, { type FlipbookHandle } from '@/components/Flipbook';
import { CATALOG_STRINGS, type SiteLang } from '@/lib/catalog-i18n';

export function IconEye({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

// Przycisk „Zajrzyj do środka” z podglądem kilku stron książki na stronie.
export default function SamplePreview({
  pages,
  smallPages,
  bookTitle,
  amazonUrl,
  siteLang,
  variant = 'button',
  cover,
  largePrint = false,
  start = 1,
}: {
  pages: string[];
  // 'strip': te same strony w wersji 500 px na miniatury
  smallPages?: string[];
  // okładka — podgląd zaczyna się od zamkniętej książki, która się otwiera
  cover?: string;
  // duży druk: przycisk od razu pokazuje pojedyncze duże strony (liczy się wielkość cyfr)
  largePrint?: boolean;
  bookTitle: string;
  amazonUrl: string;
  siteLang: SiteLang;
  // 'button' — sam przycisk „Zajrzyj do środka”; 'strip' — pasek miniatur stron
  // widoczny od razu, kliknięcie otwiera ten sam podgląd na wybranej stronie.
  variant?: 'button' | 'strip';
  // 'strip': pierwsza miniatura (numer strony od 1); wcześniejsze idą na koniec paska
  start?: number;
}) {
  const t = CATALOG_STRINGS[siteLang];
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const book = useRef<FlipbookHandle>(null);
  const [view, setView] = useState({ first: -1, last: -1, atStart: true, atEnd: false });
  const [single, setSingle] = useState(false);
  const [ratio, setRatio] = useState(17 / 22);
  // 'book' — przewracana książka; 'page' — jedna duża strona (miniatury, powiększenie, duży druk)
  const [mode, setMode] = useState<'book' | 'page'>('book');
  // strona otwarta z książki — wtedy jest „Wróć do książki”
  const [fromBook, setFromBook] = useState(false);
  // książka po powrocie z powiększenia — bez ponownego otwierania okładki
  const [returning, setReturning] = useState(false);
  const last = pages.length - 1;
  const numbered = pages.map((src, i) => ({ src, i }));
  const stripOrder = [...numbered.slice(start - 1), ...numbered.slice(0, start - 1)];
  const prev = useCallback(() => {
    if (mode === 'book') book.current?.prev();
    else setIndex((i) => Math.max(0, i - 1));
  }, [mode]);
  const next = useCallback(() => {
    if (mode === 'book') book.current?.next();
    else setIndex((i) => Math.min(last, i + 1));
  }, [mode, last]);
  const zoom = useCallback((n: number) => {
    setIndex(n);
    setFromBook(true);
    setMode('page');
  }, []);
  const backToBook = useCallback(() => {
    setFromBook(false);
    setReturning(true);
    setMode('book');
  }, []);

  // Wąski ekran: jedna strona zamiast rozkładówki.
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setSingle(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  // Proporcje strony z pierwszego obrazka (letter 17/22, mini 145/205…).
  useEffect(() => {
    const img = new Image();
    img.onload = () => img.naturalWidth && setRatio(img.naturalWidth / img.naturalHeight);
    img.src = pages[0];
  }, [pages]);
  const spread = single ? ratio : 2 * ratio;
  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [open, close, prev, next]);

  const navBtn =
    'absolute top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-2xl font-bold text-navy shadow-cover transition hover:bg-white disabled:pointer-events-none disabled:opacity-0 z-10';

  const stripRef = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const updateArrows = useCallback(() => {
    const el = stripRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);
  useEffect(() => {
    updateArrows();
    window.addEventListener('resize', updateArrows);
    return () => window.removeEventListener('resize', updateArrows);
  }, [updateArrows]);
  const scrollStrip = (dir: 1 | -1) => {
    const el = stripRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  return (
    <>
      {variant === 'strip' ? (
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h2 className="font-display text-2xl font-800 text-navy">{t.detail.lookInside}</h2>
            <p className="text-sm text-ink/60">{t.detail.sampleHint}</p>
          </div>
          <div className="relative mt-5">
            <ul
              ref={stripRef}
              onScroll={updateArrows}
              className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto px-4 pb-10 pt-2 [mask-image:linear-gradient(to_right,black_85%,transparent)] sm:mx-0 sm:scroll-px-1 sm:px-1"
            >
              {stripOrder.map(({ src, i }) => (
                <li key={src} className="shrink-0 snap-start">
                  <button
                    type="button"
                    onClick={(e) => {
                      triggerRef.current = e.currentTarget;
                      setIndex(i);
                      setMode('page');
                      setFromBook(false);
                      setOpen(true);
                    }}
                    className="block rounded-md bg-white p-1.5 shadow-cover transition hover:-translate-y-1"
                    aria-label={`${t.detail.lookInside}: ${t.detail.samplePage(i + 1, pages.length)}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={smallPages?.[i] ?? src}
                      alt={`${bookTitle} — ${t.detail.samplePage(i + 1, pages.length)}`}
                      loading="lazy"
                      className="aspect-[17/22] h-[15rem] w-auto rounded-sm object-cover sm:h-[20rem]"
                    />
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => scrollStrip(-1)}
              disabled={!canPrev}
              aria-label={t.detail.samplePrev}
              className={`${navBtn} !top-[calc(50%-1rem)] left-0 sm:-left-5`}
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => scrollStrip(1)}
              disabled={!canNext}
              aria-label={t.detail.sampleNext}
              className={`${navBtn} !top-[calc(50%-1rem)] right-0 sm:-right-5`}
            >
              ›
            </button>
          </div>
        </div>
      ) : (
      <button
        ref={triggerRef}
        type="button"
        onClick={(e) => {
          triggerRef.current = e.currentTarget;
          setIndex(0);
          setMode(largePrint ? 'page' : 'book');
          setFromBook(false);
          setReturning(false);
          setOpen(true);
        }}
        className="inline-flex items-center gap-2 text-sm font-semibold text-ink/70 underline decoration-dotted decoration-ink/40 underline-offset-4 hover:text-orange-ink"
      >
        <IconEye className="h-4 w-4" />
        {t.detail.lookInside}
      </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${t.detail.lookInside}: ${bookTitle}`}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-navy/90 px-4 py-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label={t.detail.sampleClose}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-2xl leading-none text-navy hover:bg-white"
          >
            ×
          </button>

          {mode === 'book' ? (
          <div
            className="relative w-full"
            style={{ aspectRatio: `${spread}`, maxWidth: `min(100%, calc((100vh - 10rem) * ${spread}), ${single ? 32 : 64}rem)` }}
            onTouchStart={(e) => {
              touchX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (dx > 40) prev();
              else if (dx < -40) next();
              touchX.current = null;
            }}
          >
            <Flipbook
              ref={book}
              pages={pages}
              cover={cover}
              single={single}
              startPage={index}
              instant={returning}
              alt={(n) => `${bookTitle} — ${t.detail.samplePage(n, pages.length)}`}
              coverAlt={bookTitle}
              zoomLabel={t.detail.sampleZoom}
              onPageClick={zoom}
              onChange={setView}
            />
            <button type="button" onClick={prev} disabled={view.atStart} aria-label={t.detail.samplePrev} className={`${navBtn} left-0 -translate-x-1/3 sm:-left-14 sm:translate-x-0`}>
              ‹
            </button>
            <button type="button" onClick={next} disabled={view.atEnd} aria-label={t.detail.sampleNext} className={`${navBtn} right-0 translate-x-1/3 sm:-right-14 sm:translate-x-0`}>
              ›
            </button>
          </div>
          ) : (
          <div
            className="relative flex max-h-[calc(100vh-9rem)] w-full max-w-2xl justify-center"
            onTouchStart={(e) => {
              touchX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (dx > 40) prev();
              else if (dx < -40) next();
              touchX.current = null;
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={pages[index]}
              alt={`${bookTitle} — ${t.detail.samplePage(index + 1, pages.length)}`}
              className="max-h-[calc(100vh-9rem)] w-auto rounded-md bg-white object-contain shadow-cover"
            />
            <button type="button" onClick={prev} disabled={index === 0} aria-label={t.detail.samplePrev} className={`${navBtn} left-0 sm:-left-14`}>
              ‹
            </button>
            <button type="button" onClick={next} disabled={index === last} aria-label={t.detail.sampleNext} className={`${navBtn} right-0 sm:-right-14`}>
              ›
            </button>
          </div>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {mode === 'page' && fromBook && (
              <button
                type="button"
                onClick={backToBook}
                className="inline-flex items-center gap-2 rounded-md border border-white/40 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <span aria-hidden="true">←</span> {t.detail.sampleBack}
              </button>
            )}
            <p className="text-sm font-semibold text-white/80" aria-live="polite">
              {mode === 'page'
                ? t.detail.samplePage(index + 1, pages.length)
                : view.first < 0
                  ? '\u00a0'
                  : view.last > view.first
                    ? t.detail.samplePages(view.first + 1, view.last + 1, pages.length)
                    : t.detail.samplePage(view.first + 1, pages.length)}
            </p>
            {amazonUrl && (
              <a
                href={amazonUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-block rounded-md bg-orange px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-orange/90"
              >
                {t.card.buy}
              </a>
            )}
          </div>
        </div>
      )}
    </>
  );
}
