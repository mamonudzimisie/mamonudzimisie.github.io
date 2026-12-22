import type { Metadata } from 'next';
import HtmlLang from '@/components/HtmlLang';
import HeaderEn from '@/components/HeaderEn';
import FooterEn from '@/components/FooterEn';

export const metadata: Metadata = {
  title: {
    default: 'ZALKA BOOKS — puzzle books for adults and seniors',
    template: '%s | ZALKA BOOKS',
    absolute: 'ZALKA BOOKS — puzzle books for adults and seniors',
  },
  description:
    'Large print sudoku, Killer Sudoku, Kakuro and word searches for learning Spanish. Pencil in hand, screen-free — on Amazon.',
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    siteName: 'ZALKA BOOKS',
    title: 'ZALKA BOOKS — puzzle books for adults and seniors',
    description: 'Large print sudoku, number puzzles and Spanish word searches that really draw you in — screen-free.',
    images: [{ url: '/og/en.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ZALKA BOOKS — puzzle books for adults and seniors',
    description: 'Large print sudoku, number puzzles and Spanish word searches that really draw you in — screen-free.',
    images: ['/og/en.jpg'],
  },
};

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <HtmlLang lang="en" />
      <HeaderEn />
      <main className="flex-1">{children}</main>
      <FooterEn />
    </>
  );
}
