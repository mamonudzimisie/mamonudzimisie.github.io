import type { Metadata } from 'next';
import HomePage from '@/components/HomePage';
import { getBookBySlug, getFeaturedBooks } from '@/data/books';
import { SITE_URL } from '@/lib/site';

// Kolejność w wachlarzu: pierwsza z przodu, druga po prawej, ostatnia po lewej.
// Te same trzy wykreślanki tematyczne i w tym samym układzie co na karcie serii
// pod spodem (Kate, 2026-12-14; wcześniej trzy tomy Sudoku dużym drukiem).
const HERO_SLUGS = [
  'tak-bylo-w-prl-u',
  'cala-babcia',
  'wielki-polow',
];

export const metadata: Metadata = {
  alternates: {
    canonical: `${SITE_URL}/pl`,
    languages: {
      pl: `${SITE_URL}/pl`,
      de: `${SITE_URL}/de`,
      en: `${SITE_URL}/en`,
      'x-default': `${SITE_URL}/en`,
    },
  },
};

// Układ i teksty strony głównej: components/HomePage.tsx (wspólne dla PL/DE/EN).
export default function HomePagePl() {
  const heroBooks = HERO_SLUGS.flatMap((slug) => getBookBySlug(slug) ?? []);

  return <HomePage lang="pl" heroBooks={heroBooks} featuredBooks={getFeaturedBooks('pl')} />;
}
