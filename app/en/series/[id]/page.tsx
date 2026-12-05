import { notFound } from 'next/navigation';
import SeriesPage, { seriesMetadata, seriesStaticParams } from '@/components/SeriesPage';

const LANG = 'en' as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return seriesStaticParams(LANG);
}

export function generateMetadata({ params }: { params: { id: string } }) {
  return seriesMetadata(LANG, params.id);
}

export default function Page({ params }: { params: { id: string } }) {
  if (!seriesStaticParams(LANG).some(({ id }) => id === params.id)) notFound();
  return <SeriesPage lang={LANG} id={params.id} />;
}
