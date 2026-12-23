'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { SiteLang } from '@/lib/catalog-i18n';

// Sezonowy pasek na stronie głównej (np. prezenty na święta albo Dzień Babci).
// Pokazuje pierwszy wpis, którego okres (`from`–`until`, włącznie) obejmuje dziś;
// krótsze okazje wpisuj przed dłuższymi. HTML powstaje z datą budowania strony,
// a przeglądarka poprawia go na dzisiejszą, więc zmiana nie wymaga wdrożenia.
type Seasonal = { text: string; link: string; href: string; from?: string; until: string };

const SEASONAL: Partial<Record<SiteLang, Seasonal[]>> = {
  pl: [
    {
      text: 'Nowy rok, nowy budżet?',
      link: 'Zacznij od 5 prostych kroków',
      href: '/pl/blog/jak-zaczac-budzet-domowy',
      from: '2026-12-26',
      until: '2027-01-06',
    },
    {
      text: '21 stycznia jest Dzień Babci. Szukasz prezentu?',
      link: 'Zobacz „Całą babcię”',
      href: '/pl/blog/cala-babcia-prezent-na-dzien-babci',
      until: '2027-01-21',
    },
  ],
  de: [
    {
      text: 'Noch ein Geschenk für Weihnachten gesucht?',
      link: 'Rätselbücher im Großdruck ansehen',
      href: '/de/raetsel-grossdruck',
      until: '2026-12-24',
    },
  ],
};

export default function SeasonalStrip({ lang, buildDate }: { lang: SiteLang; buildDate: string }) {
  // Pierwszy render z datą budowania, żeby zgadzał się z HTML-em.
  const [today, setToday] = useState(buildDate);
  useEffect(() => setToday(new Date().toISOString().slice(0, 10)), []);
  const item = SEASONAL[lang]?.find((s) => (!s.from || s.from <= today) && today <= s.until);
  if (!item) return null;
  return (
    <div className="px-4 sm:px-6">
      <Link
        href={item.href}
        className="group mx-auto flex max-w-6xl flex-col items-center justify-center gap-x-3 gap-y-1 rounded-2xl bg-[#F6E6DC] px-5 py-4 text-center text-base text-navy ring-1 ring-orange/20 transition hover:ring-orange/50 sm:flex-row"
      >
        <span>{item.text}</span>
        <span className="font-semibold text-orange underline underline-offset-4">
          {item.link} <span aria-hidden="true">→</span>
        </span>
      </Link>
    </div>
  );
}
