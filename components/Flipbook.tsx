'use client';

import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';

// Książka, która się otwiera i przewraca kartki — podgląd „Zajrzyj do środka”.
// Czysty CSS 3D: każda kartka to dwie strony (przód/tył) obracane wokół grzbietu.
//
// Kartka 0 = okładka (tył: wyklejka), potem kolejne kartki ze stronami parami
// (strona 1 na prawej, jak w prawdziwej książce), na końcu wyklejka tylna.
// Na wąskim ekranie (`single`) książka ma szerokość jednej strony, a odwrócona
// kartka znika za lewą krawędzią — widać zawsze jedną stronę.

export type FlipbookHandle = { prev: () => void; next: () => void };

const TURN_MS = 750;
const RIFFLE_MS = 110;
const PAPER = '#FBF8F2';

type Props = {
  pages: string[];
  cover?: string;
  alt: (n: number) => string;
  coverAlt: string;
  // indeks strony (0..), którą pokazać po otwarciu
  startPage: number;
  single: boolean;
  // bez animacji otwarcia (powrót z powiększonej strony)
  instant?: boolean;
  zoomLabel: string;
  onPageClick: (n: number) => void;
  onChange: (state: { first: number; last: number; atStart: boolean; atEnd: boolean }) => void;
};

const Flipbook = forwardRef<FlipbookHandle, Props>(function Flipbook(
  { pages, cover, alt, coverAlt, startPage, single, instant, zoomLabel, onPageClick, onChange },
  ref,
) {
  // Strony jako lista „twarzy”: null = czysty papier (wyklejka).
  // Rozkładówka: okładka | wyklejka, s1 | s2, s3 | ... ; jedna strona: każda kartka ma czysty tył.
  type Face = { src: string; kind: 'cover' | 'page'; n: number } | null;
  const sheets: [Face, Face][] = [];
  if (single) {
    if (cover) sheets.push([{ src: cover, kind: 'cover', n: -1 }, null]);
    pages.forEach((src, i) => sheets.push([{ src, kind: 'page', n: i }, null]));
  } else {
    const faces: Face[] = [];
    if (cover) faces.push({ src: cover, kind: 'cover', n: -1 }, null);
    pages.forEach((src, i) => faces.push({ src, kind: 'page', n: i }));
    // ostatnia strona na lewej potrzebuje jeszcze kartki po prawej (wyklejka tylna)
    if (faces.length % 2) faces.push(null);
    else faces.push(null, null);
    for (let i = 0; i < faces.length; i += 2) sheets.push([faces[i], faces[i + 1]]);
  }
  const total = sheets.length;
  const first = cover ? 1 : 0; // ile kartek odwrócić, żeby zobaczyć pierwszą stronę
  // ostatnia kartka zostaje po prawej (rozkładówka: wyklejka; jedna strona: ostatnia strona)
  const maxFlipped = total - 1;

  const targetFor = useCallback(
    (page: number) => {
      for (let i = 0; i < sheets.length; i++) {
        const [f, b] = sheets[i];
        if (f?.kind === 'page' && f.n === page) return Math.min(maxFlipped, i);
        if (b?.kind === 'page' && b.n === page) return Math.min(maxFlipped, i + 1);
      }
      return first;
    },
    // sheets wynika z pages/cover/single
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [pages, cover, single, first, maxFlipped],
  );

  const [flipped, setFlipped] = useState(0);
  const [moving, setMoving] = useState<number[]>([]);
  const timers = useRef<number[]>([]);
  const reduced = useRef(false);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  // Obróć kartki po kolei (z lekkim opóźnieniem — jak przy kartkowaniu).
  // flippedRef = cel (do strzałek), shownRef = ile kartek już faktycznie odwrócono
  const flippedRef = useRef(0);
  const shownRef = useRef(0);
  const goTo = useCallback(
    (target: number) => {
      target = Math.max(0, Math.min(maxFlipped, target));
      clearTimers();
      const from = shownRef.current;
      flippedRef.current = target;
      if (target === from) return;
      const dir = target > from ? 1 : -1;
      const steps = Math.abs(target - from);
      const gap = reduced.current || steps === 1 ? 0 : RIFFLE_MS;
      for (let k = 1; k <= steps; k++) {
        const sheet = dir > 0 ? from + k - 1 : from - k;
        const run = () => {
          setMoving((m) => [...m, sheet]);
          shownRef.current = from + dir * k;
          setFlipped(from + dir * k);
          // koniec ruchu: nie w `timers` — kolejne kliknięcie nie może go skasować
          window.setTimeout(() => setMoving((m) => m.filter((x) => x !== sheet)), reduced.current ? 0 : TURN_MS);
        };
        if (k === 1) run();
        else timers.current.push(window.setTimeout(run, (k - 1) * gap));
      }
    },
    [maxFlipped],
  );

  // Po otwarciu: chwila na zamkniętą okładkę, potem otwarcie i przekartkowanie do strony.
  useEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = targetFor(startPage);
    if (reduced.current || instant) {
      flippedRef.current = shownRef.current = target;
      setFlipped(target);
      return;
    }
    const t = window.setTimeout(() => goTo(target), cover ? 450 : 0);
    return () => {
      window.clearTimeout(t);
      clearTimers();
    };
    // tylko przy otwarciu podglądu
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Zmiana trybu (obrót telefonu) — przeskocz bez animacji na tę samą stronę.
  const prevSingle = useRef(single);
  const visibleFirst = useRef(0);
  useEffect(() => {
    if (prevSingle.current === single) return;
    prevSingle.current = single;
    clearTimers();
    setMoving([]);
    const t = targetFor(Math.max(0, visibleFirst.current));
    flippedRef.current = shownRef.current = t;
    setFlipped(t);
  }, [single, targetFor]);

  // Które strony widać (do licznika „Strona x z y”).
  useEffect(() => {
    let a: number;
    let b: number;
    if (single) {
      const face = sheets[Math.min(flipped, total - 1)]?.[0];
      a = b = face?.kind === 'page' ? face.n : -1;
    } else {
      const left = flipped > 0 ? sheets[flipped - 1][1] : null;
      const right = flipped < total ? sheets[flipped][0] : null;
      const ns = [left, right].filter((f) => f?.kind === 'page').map((f) => f!.n);
      a = ns.length ? Math.min(...ns) : -1;
      b = ns.length ? Math.max(...ns) : -1;
    }
    if (a >= 0) visibleFirst.current = a;
    onChange({ first: a, last: b, atStart: flipped <= first, atEnd: flipped >= maxFlipped });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flipped, single, total, first, maxFlipped]);

  useImperativeHandle(ref, () => ({
    prev: () => goTo(Math.max(first, flippedRef.current - 1)),
    next: () => goTo(flippedRef.current + 1),
  }));

  const closed = flipped === 0 && !!cover;
  const face = (f: Face, back: boolean) => (
    <div
      className={`absolute inset-0 overflow-hidden ${f ? (f.kind === 'page' ? 'cursor-zoom-in' : 'cursor-pointer') : ''}`}
      role={f ? 'button' : undefined}
      aria-label={f?.kind === 'page' ? `${zoomLabel}: ${alt(f.n + 1)}` : undefined}
      onClick={() => {
        if (f?.kind === 'page') onPageClick(f.n);
        else if (f?.kind === 'cover') goTo(first);
      }}
      style={{
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        transform: back ? 'rotateY(180deg)' : undefined,
        background: PAPER,
        borderRadius: back ? '6px 0 0 6px' : '0 6px 6px 0',
      }}
    >
      {f && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={f.src}
          alt={f.kind === 'cover' ? coverAlt : alt(f.n + 1)}
          draggable={false}
          className="h-full w-full select-none object-cover"
        />
      )}
      {/* cień przy grzbiecie — strona zagina się do środka */}
      {!(f?.kind === 'cover') && !single && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 w-[16%] ${
            back
              ? 'right-0 bg-gradient-to-l from-black/[0.18] via-black/[0.05] to-transparent'
              : 'left-0 bg-gradient-to-r from-black/[0.18] via-black/[0.05] to-transparent'
          }`}
        />
      )}
      {f?.kind === 'cover' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[5%] bg-gradient-to-r from-black/20 via-white/10 to-transparent"
        />
      )}
    </div>
  );

  return (
    <div
      className="relative h-full w-full"
      style={{
        perspective: '2200px',
        // zamknięta książka stoi na środku; otwarta — grzbiet na środku
        transform: !single && closed ? 'translateX(-25%)' : undefined,
        transition: reduced.current ? undefined : `transform ${TURN_MS}ms cubic-bezier(.3,.7,.3,1)`,
      }}
    >
      {/* cień pod książką */}
      <div
        aria-hidden="true"
        className="absolute inset-y-[3%] rounded-lg bg-black/40 blur-2xl"
        style={{
          left: single ? '2%' : closed ? '52%' : '2%',
          right: '2%',
          transition: `left ${TURN_MS}ms`,
        }}
      />
      {sheets.map(([front, back], i) => {
        const isFlipped = i < flipped;
        // kartka w ruchu nad resztą; kilka w ruchu — w tej samej kolejności co leżące
        const base = isFlipped ? i + 1 : total - i;
        const z = moving.includes(i) ? total + 2 + base : base;
        return (
          <div
            key={i}
            className="absolute inset-y-0"
            style={{
              left: single ? 0 : '50%',
              width: single ? '100%' : '50%',
              transformOrigin: 'left center',
              transformStyle: 'preserve-3d',
              transform: `rotateY(${isFlipped ? -180 : 0}deg)`,
              transition: reduced.current ? undefined : `transform ${TURN_MS}ms cubic-bezier(.45,.05,.3,1), opacity ${TURN_MS}ms`,
              opacity: single && isFlipped ? 0 : 1,
              zIndex: z,
            }}
          >
            {face(front, false)}
            {face(back, true)}
          </div>
        );
      })}
    </div>
  );
});

export default Flipbook;
