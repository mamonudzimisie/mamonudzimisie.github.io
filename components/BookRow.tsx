'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

// Jedna seria = jeden wiersz w katalogu. Karty stoją obok siebie i przewijają
// się w bok (palcem, gładzikiem albo strzałkami); strzałka znika, gdy w danym
// kierunku nie ma już nic do pokazania.
//
// Żeby było widać, że wiersz idzie dalej (Kate 2026-12-06: „bardziej widać,
// że linia jest do przewinięcia”): ostatnia widoczna karta jest ucięta
// (szerokości kart w BookCatalog), krawędź z dalszymi książkami łagodnie
// blednie, strzałka „dalej” jest pełna i widać ją też na telefonie, a pod
// wierszem cienki pasek pokazuje, jaką część serii widać i gdzie jesteśmy.
export default function BookRow({
  children,
  prevLabel,
  nextLabel,
}: {
  children: ReactNode;
  prevLabel: string;
  nextLabel: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  // pasek postępu: część widoczna i jej początek, oba jako ułamek całości
  const [view, setView] = useState({ size: 1, start: 0 });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
    const size = el.scrollWidth > 0 ? Math.min(1, el.clientWidth / el.scrollWidth) : 1;
    setView({ size, start: el.scrollWidth > 0 ? el.scrollLeft / el.scrollWidth : 0 });
  }, []);

  useEffect(() => {
    update();
    const el = track.current;
    if (!el) return;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [update]);

  const scroll = (direction: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  const scrollable = view.size < 0.99;
  const arrow =
    'absolute top-[6.25rem] z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full shadow-md transition sm:top-[7.5rem] sm:h-12 sm:w-12 lg:top-[8.5rem]';
  // wygaszenie krawędzi w kolorze tła strony; pod strzałką, nie przechwytuje kliknięć
  const fade = 'pointer-events-none absolute top-0 bottom-4 z-10 w-10 from-paper to-transparent transition-opacity duration-300 sm:w-16';

  // flow-root + -mt-8/pt-8: zapas nad okładkami, bo otwierana okładka (OpeningCover)
  // wychyla się w stronę widza i przewijany wiersz ucinałby jej górny róg.
  return (
    <div className="relative flow-root">
      <div
        ref={track}
        onScroll={update}
        className="-mx-4 -mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-4 pb-4 pt-8 [scrollbar-width:none] sm:mx-0 sm:gap-8 sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
      <div aria-hidden="true" className={`${fade} -left-4 bg-gradient-to-r sm:left-0 ${canPrev ? 'opacity-100' : 'opacity-0'}`} />
      <div aria-hidden="true" className={`${fade} -right-4 bg-gradient-to-l sm:right-0 ${canNext ? 'opacity-100' : 'opacity-0'}`} />
      {canPrev && (
        <button
          type="button"
          aria-label={prevLabel}
          onClick={() => scroll(-1)}
          className={`${arrow} -left-3 hidden border border-navy/15 bg-paper/95 text-navy hover:border-orange hover:text-orange-ink sm:flex lg:-left-6`}
        >
          <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M12.5 4.5 7 10l5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}
      {canNext && (
        <button
          type="button"
          aria-label={nextLabel}
          onClick={() => scroll(1)}
          className={`${arrow} -right-1 bg-orange text-paper hover:bg-orange-ink sm:-right-3 lg:-right-6`}
        >
          <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
            <path d="M7.5 4.5 13 10l-5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}
      {scrollable && (
        <div aria-hidden="true" className="mx-auto mt-2 h-1 w-40 overflow-hidden rounded-full bg-ink/10 sm:w-56">
          <div
            className="h-full rounded-full bg-orange/70 transition-[margin] duration-150"
            style={{ width: `${view.size * 100}%`, marginLeft: `${view.start * 100}%` }}
          />
        </div>
      )}
    </div>
  );
}
