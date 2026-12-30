import Link from 'next/link';
import { getPosts, type PostLang } from '@/data/posts';
import { responsiveImage } from '@/lib/smallImages';

const TEXT = {
  pl: { heading: 'Blog', empty: 'Wkrótce pojawią się tu pierwsze wpisy.', more: 'Czytaj', locale: 'pl-PL' },
  de: { heading: 'Blog', empty: 'Die ersten Beiträge folgen bald.', more: 'Lesen', locale: 'de-DE' },
  en: { heading: 'Blog', empty: 'Our first posts are coming soon.', more: 'Read', locale: 'en-GB' },
};

export function formatPostDate(date: string, lang: PostLang) {
  return new Date(date).toLocaleDateString(TEXT[lang].locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function BlogList({ lang }: { lang: PostLang }) {
  const t = TEXT[lang];
  const posts = getPosts(lang);

  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-display text-4xl font-800 text-navy sm:text-5xl">{t.heading}</h1>
        {posts.length === 0 ? (
          <p className="mt-6 text-ink/80">{t.empty}</p>
        ) : (
          // Równa siatka, po trzy w rzędzie (Kate, 2026-12-06: czytelniej niż
          // wyróżniony szeroki pierwszy wpis).
          <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <li key={post.slug}>
                <article className="group relative flex h-full flex-col">
                  <div className="relative aspect-[3/2] overflow-hidden rounded-md bg-paper-soft">
                    {post.thumb ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        {...responsiveImage(post.thumb, '(min-width: 1200px) 363px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, calc(100vw - 2rem)')}
                        alt=""
                        // Pierwszy rząd widać od razu, reszta czeka na przewinięcie.
                        loading={index < 3 ? 'eager' : 'lazy'}
                        fetchPriority={index === 0 ? 'high' : 'auto'}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                      />
                    ) : post.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={post.image}
                        alt=""
                        loading="lazy"
                        // Zawsze cały obrazek (object-contain): ramka 3:2 przycinała
                        // grafiki o innych proporcjach (szerokie rysunki, kwadraty).
                        className={`h-full w-full object-contain transition duration-500 group-hover:scale-[1.03] ${
                          post.image.startsWith('/covers/')
                            ? 'p-6 drop-shadow-[0_14px_18px_rgba(30,28,25,0.25)]'
                            : ''
                        }`}
                      />
                    ) : null}
                  </div>
                  <div className="flex flex-col">
                  <time dateTime={post.date} className="mt-5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink/70">
                    {formatPostDate(post.date, lang)}
                  </time>
                  <h2 className="mt-2 font-display text-xl font-700 leading-snug text-navy sm:text-2xl">
                    {/* Link rozciągnięty na całą kartę (after:inset-0). */}
                    <Link
                      href={`/${lang}/blog/${post.slug}`}
                      className="transition-colors after:absolute after:inset-0 group-hover:text-orange-ink"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-3 line-clamp-3 leading-relaxed text-ink/70">{post.excerpt}</p>
                  <span aria-hidden="true" className="mt-4 text-sm font-medium text-navy">
                    {t.more} →
                  </span>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
