'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

// Jedna seria = jeden wiersz w katalogu. Karty stoją obok siebie i przewijają
// się w bok (palcem, gładzikiem albo strzałkami); strzałka znika, gdy w danym
// kierunku nie ma już nic do pokazania.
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

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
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
    el.scrollBy({ left: direction * el.clientWidth * 0.9, behavior: 'smooth' });
  };

  const arrow =
    'absolute top-[6.25rem] z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-navy/15 bg-paper/95 text-navy shadow-md transition hover:border-orange hover:text-orange-ink sm:top-[7.5rem] sm:flex lg:top-[8.5rem]';

  return (
    <div className="relative">
      <div
        ref={track}
        onScroll={update}
        className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-4 pb-4 [scrollbar-width:none] sm:mx-0 sm:gap-8 sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
      {canPrev && (
        <button type="button" aria-label={prevLabel} onClick={() => scroll(-1)} className={`${arrow} -left-3 lg:-left-6`}>
          <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M12.5 4.5 7 10l5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}
      {canNext && (
        <button type="button" aria-label={nextLabel} onClick={() => scroll(1)} className={`${arrow} -right-3 lg:-right-6`}>
          <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M7.5 4.5 13 10l-5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}
    </div>
  );
}
