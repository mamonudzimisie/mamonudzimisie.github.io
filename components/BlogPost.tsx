import { responsiveHtml, responsiveImage } from '@/lib/smallImages';
import Link from 'next/link';
import { getPosts, type Post } from '@/data/posts';
import { formatPostDate } from './BlogList';
import MiniWordSearch from './MiniWordSearch';
import JsonLd from '@/components/JsonLd';
import { breadcrumbJsonLd, organizationRef } from '@/lib/jsonld';
import { SITE_URL } from '@/lib/site';

// Znacznik zostawiany przez {{wykreslanka …}} w data/posts/index.ts.
const PUZZLE_MARKER = /<div data-puzzle="(\d+)"><\/div>/;

const PROSE =
  'space-y-4 leading-relaxed text-ink/80 text-lg [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_a]:underline-offset-4 [&_blockquote]:border-l-2 [&_blockquote]:border-[#E2C48A] [&_blockquote]:py-1 [&_blockquote]:pl-6 [&_blockquote]:font-display [&_blockquote]:text-[1.375rem] [&_blockquote]:italic [&_blockquote]:leading-snug [&_blockquote]:text-navy [&_h2]:!mt-16 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:font-800 [&_h2]:text-navy [&_h3]:!mt-10 [&_h3]:font-display [&_h3]:text-2xl [&_h3]:font-700 [&_h3]:text-navy [&_hr]:!my-10 [&_hr]:border-ink/10 [&_img]:rounded-lg [&_li]:ml-6 [&_li]:pl-1 [&_li]:marker:text-orange [&_ol]:list-decimal [&_strong]:text-ink [&_table]:!my-6 [&_table]:w-full [&_table]:text-base [&_td]:border-t [&_td]:border-ink/10 [&_td]:py-2 [&_td]:pr-3 [&_td]:align-top [&_td:first-child]:whitespace-nowrap [&_td:first-child]:font-semibold [&_td:first-child]:text-ink [&_th]:pb-2 [&_th]:pr-3 [&_th]:text-left [&_th]:align-bottom [&_th]:text-navy [&_ul]:list-disc [&_ul]:space-y-2';

const TEXT = {
  pl: { back: '← Wszystkie wpisy', minutes: 'min czytania', more: 'Przeczytaj też' },
  de: { back: '← Alle Beiträge', minutes: 'Min. Lesezeit', more: 'Lesen Sie auch' },
  en: { back: '← All posts', minutes: 'min read', more: 'Read next' },
};

function readingMinutes(html: string): number {
  const words = html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

// Obrazek sprzed pierwszego śródtytułu idzie do nagłówka wpisu.
function splitLeadImage(html: string): { image?: string; body: string } {
  const intro = html.split(/<h[23]/)[0];
  const match = intro.match(/<p>(<img [^>]+>)<\/p>\s*/);
  return match ? { image: match[1], body: html.replace(match[0], '') } : { body: html };
}

// „### 1. Powód” z treścią do następnego śródtytułu → karta z dużym numerem.
function numberedCards(html: string): string {
  return html.replace(
    /<h3>(\d+)\. ([\s\S]*?)<\/h3>([\s\S]*?)(?=<h[23]|<hr|$)/g,
    (_, n: string, title: string, body: string) =>
      `<section class="post-card"><span class="post-card-number" aria-hidden="true">${n}</span><div class="min-w-0 space-y-3"><h3>${title}</h3>${body}</div></section>`,
  );
}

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
  const t = TEXT[post.lang];
  const lead = splitLeadImage(post.html);
  const related = getPosts(post.lang)
    .filter((other) => other.slug !== post.slug)
    .slice(0, 3);
  return (
    <article className="pb-16 sm:pb-24">
      <JsonLd data={jsonLd} />
      <header className={`bg-[linear-gradient(110deg,#F8D3C0_0%,#F3DDB0_50%,#CFE3CF_100%)] px-4 pt-10 sm:px-6 sm:pt-14 ${lead.image ? 'pb-28 sm:pb-44' : 'pb-12 sm:pb-16'}`}>
        <div className="mx-auto max-w-3xl">
          <Link href={`/${post.lang}/blog`} className="text-sm font-semibold text-navy hover:text-orange-ink">
            {t.back}
          </Link>
          <h1 className="mt-8 text-balance font-display text-4xl font-800 leading-[1.12] text-navy sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-5 text-sm text-ink/70">
            <time dateTime={post.date}>{formatPostDate(post.date, post.lang)}</time>
            {' · '}
            {readingMinutes(post.html)} {t.minutes}
          </p>
        </div>
      </header>
      {lead.image && (
        <div className="px-4 sm:px-6">
          <div
            className="mx-auto -mt-20 max-w-3xl sm:-mt-32 [&_img]:w-full [&_img]:rounded-xl [&_img]:shadow-cover-lg"
            dangerouslySetInnerHTML={{ __html: responsiveHtml(lead.image, '(min-width: 800px) 768px, calc(100vw - 2rem)', true) }}
          />
        </div>
      )}
      <div className="post-body mx-auto mt-10 max-w-2xl px-4 sm:mt-12 sm:px-6 lg:px-0">
        {lead.body.split(PUZZLE_MARKER).map((part, i) =>
          // split z grupą przeplata: html, numer planszy, html, …
          i % 2 === 1 ? (
            <MiniWordSearch key={i} puzzle={post.puzzles[Number(part)]} lang={post.lang} />
          ) : (
            <div key={i} className={PROSE} dangerouslySetInnerHTML={{ __html: responsiveHtml(numberedCards(part), '(min-width: 700px) 672px, calc(100vw - 2rem)') }} />
          ),
        )}
      </div>
      {related.length > 0 && (
        <aside className="mx-auto mt-20 max-w-5xl px-4 sm:px-6">
          <h2 className="border-t border-ink/10 pt-10 font-display text-3xl font-800 text-navy">{t.more}</h2>
          <ul className="mt-8 grid gap-8 sm:grid-cols-3">
            {related.map((other) => (
              <li key={other.slug} className="group relative">
                <div className="aspect-[3/2] overflow-hidden rounded-md bg-paper-soft">
                  {(other.thumb ?? other.image) && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      {...responsiveImage((other.thumb ?? other.image)!, '(min-width: 1024px) 320px, (min-width: 640px) 31vw, calc(100vw - 2rem)')}
                      alt=""
                      loading="lazy"
                      className={`h-full w-full ${other.thumb ? 'object-cover' : 'object-contain'}`}
                    />
                  )}
                </div>
                <h3 className="mt-4 font-display text-lg font-700 leading-snug text-navy">
                  <Link
                    href={`/${other.lang}/blog/${other.slug}`}
                    className="transition-colors after:absolute after:inset-0 group-hover:text-orange-ink"
                  >
                    {other.title}
                  </Link>
                </h3>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </article>
  );
}
