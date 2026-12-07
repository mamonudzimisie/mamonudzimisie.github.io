import type { Metadata } from 'next';
import HtmlLang from '@/components/HtmlLang';
import HeaderEn from '@/components/HeaderEn';
import FooterEn from '@/components/FooterEn';

export const metadata: Metadata = {
  title: {
    default: 'ZALKA BOOKS — puzzle books for kids and adults',
    template: '%s | ZALKA BOOKS',
    absolute: 'ZALKA BOOKS — puzzle books for kids and adults',
  },
  description:
    'Puzzles for kids and adults, word searches for learning languages, planners and journals to fill in. Pencil in hand, screen-free — on Amazon.',
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    siteName: 'ZALKA BOOKS',
    title: 'ZALKA BOOKS — puzzle books for kids and adults',
    description: 'Puzzles, language word searches, planners and journals that really draw you in — screen-free.',
    images: [{ url: '/og/en.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ZALKA BOOKS — puzzle books for kids and adults',
    description: 'Puzzles, language word searches, planners and journals that really draw you in — screen-free.',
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
