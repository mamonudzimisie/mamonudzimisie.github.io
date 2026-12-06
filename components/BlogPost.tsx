import Link from 'next/link';
import type { Post } from '@/data/posts';
import { formatPostDate } from './BlogList';
import MiniWordSearch from './MiniWordSearch';
import JsonLd from '@/components/JsonLd';
import { breadcrumbJsonLd, organizationRef } from '@/lib/jsonld';
import { SITE_URL } from '@/lib/site';

// Znacznik zostawiany przez {{wykreslanka …}} w data/posts/index.ts.
const PUZZLE_MARKER = /<div data-puzzle="(\d+)"><\/div>/;

const PROSE =
  'space-y-4 leading-relaxed text-ink/80 text-lg [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_a]:underline-offset-4 [&_blockquote]:border-l-2 [&_blockquote]:border-[#E2C48A] [&_blockquote]:py-1 [&_blockquote]:pl-6 [&_blockquote]:font-display [&_blockquote]:text-[1.375rem] [&_blockquote]:italic [&_blockquote]:leading-snug [&_blockquote]:text-navy [&_h2]:!mt-12 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-800 [&_h2]:text-navy [&_h3]:!mt-10 [&_h3]:font-display [&_h3]:text-2xl [&_h3]:font-700 [&_h3]:text-navy [&_hr]:!my-10 [&_hr]:border-ink/10 [&_img]:rounded-lg [&_li]:ml-6 [&_li]:pl-1 [&_li]:marker:text-orange [&_ol]:list-decimal [&_strong]:text-ink [&_ul]:list-disc [&_ul]:space-y-2';

const BACK = { pl: '← Wszystkie wpisy', de: '← Alle Beiträge', en: '← All posts' };

export default function BlogPost({ post }: { post: Post }) {
  const url = `${SITE_URL}/${post.lang}/blog/${post.slug}`;
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      inLanguage: post.lang,
      url,
      mainEntityOfPage: url,
      ...(post.ogImage ?? post.image ? { image: `${SITE_URL}${post.ogImage ?? post.image}` } : {}),
      author: organizationRef,
      publisher: organizationRef,
    },
    breadcrumbJsonLd(post.lang, 'blog', post.title, url),
  ];
  return (
    <article className="px-4 py-16 sm:px-6 sm:py-20">
      <JsonLd data={jsonLd} />
      <div className="mx-auto max-w-2xl">
        <Link href={`/${post.lang}/blog`} className="text-sm font-semibold text-navy hover:text-orange-ink">
          {BACK[post.lang]}
        </Link>
        <time
          dateTime={post.date}
          className="mt-8 block text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink/70"
        >
          {formatPostDate(post.date, post.lang)}
        </time>
        <h1 className="mt-3 font-display text-4xl font-800 leading-[1.12] text-navy sm:text-5xl">{post.title}</h1>
        <div className="mt-10 border-t border-ink/10 pt-8">
          {post.html.split(PUZZLE_MARKER).map((part, i) =>
            // split z grupą przeplata: html, numer planszy, html, …
            i % 2 === 1 ? (
              <MiniWordSearch key={i} puzzle={post.puzzles[Number(part)]} lang={post.lang} />
            ) : (
              <div key={i} className={PROSE} dangerouslySetInnerHTML={{ __html: part }} />
            ),
          )}
        </div>
      </div>
    </article>
  );
}
