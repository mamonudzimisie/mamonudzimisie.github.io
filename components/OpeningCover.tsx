'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react';

// Ile trwa otwarcie po kliknięciu, zanim przejdziemy na stronę książki.
// Trzymaj w zgodzie z .opening-cover[data-open] w globals.css.
const OPEN_MS = 420;

// Klikalna okładka, która otwiera się jak książka: na myszy uchyla się po
// najechaniu, po kliknięciu (także palcem i klawiszem Enter) otwiera się
// i dopiero wtedy przechodzi na stronę książki. Pod okładką widać stronę
// z wnętrza; jej obrazek pobiera się dopiero przy pierwszym najechaniu lub
// dotknięciu, żeby katalog nie ładował kilkudziesięciu stron na zapas.
export default function OpeningCover({
  href,
  page,
  className,
  frameClassName,
  frameStyle,
  children,
}: {
  href: string;
  page?: string;
  className?: string;
  frameClassName?: string;
  frameStyle?: CSSProperties;
  children: ReactNode;
}) {
  const router = useRouter();
  const [wanted, setWanted] = useState(false);
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  // Po „wstecz” przeglądarka (zwłaszcza w telefonie) potrafi przywrócić stronę
  // dokładnie taką, jaką zostawiliśmy, czyli z otwartą okładką. Zamykamy ją przy
  // wyjściu i przy powrocie.
  useEffect(() => {
    const close = () => {
      clearTimeout(timer.current);
      setOpen(false);
    };
    window.addEventListener('pagehide', close);
    window.addEventListener('pageshow', close);
    return () => {
      clearTimeout(timer.current);
      window.removeEventListener('pagehide', close);
      window.removeEventListener('pageshow', close);
    };
  }, []);

  const want = () => setWanted(true);

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    // Nowa karta, nowe okno itp. oraz ograniczony ruch: zwykły link.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.preventDefault();
    if (open) return;
    setWanted(true);
    setOpen(true);
    timer.current = setTimeout(() => {
      router.push(href);
      // Gdyby przejście się nie udało (np. brak sieci), okładka nie zostaje otwarta.
      timer.current = setTimeout(() => setOpen(false), 3000);
    }, OPEN_MS);
  };

  return (
    <Link
      href={href}
      onClick={onClick}
      onPointerEnter={want}
      onPointerDown={want}
      onFocus={want}
      data-open={open || undefined}
      className={`opening-cover ${className ?? ''}`}
    >
      <span style={frameStyle} className={`opening-cover-book ${frameClassName ?? ''}`}>
        <span aria-hidden="true" className="opening-cover-page">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {wanted && page && <img src={page} alt="" />}
        </span>
        <span className="opening-cover-front">{children}</span>
      </span>
    </Link>
  );
}
