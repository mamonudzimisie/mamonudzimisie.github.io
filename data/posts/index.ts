import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { marked } from 'marked';
import { getBookBySlug } from '@/data/books';
import { CATALOG_STRINGS } from '@/lib/catalog-i18n';
import { thumbCover } from '@/data/coverCards';
import { buildPuzzle, type Puzzle } from './wordsearch';

export type PostLang = 'pl' | 'de' | 'en';

export type Post = {
  slug: string;
  lang: PostLang;
  title: string;
  // Krótszy tytuł do wyników Google (≤ 60 znaków), gdy nagłówek wpisu jest dłuższy.
  seoTitle?: string;
  excerpt: string;
  date: string; // YYYY-MM-DD
  // Obrazek na liście wpisów: `image` z nagłówka, inaczej pierwszy obrazek
  // z treści, inaczej okładka pierwszej książki ze znacznika {{ksiazki}}.
  image?: string;
  // Miniatura 3:2 na listę wpisów ze scripts/make_blog_thumbs.py, jeśli jest.
  thumb?: string;
  // Obrazek do udostępniania (og:image): jak `image`, ale zamiast pionowej
  // okładki poziomy obrazek książki 1200×630 z public/og/books.
  ogImage?: string;
  html: string;
  // Wykreślanki ze znaczników {{wykreslanka …}}; w html zostaje po nich
  // <div data-puzzle="N"></div>, które BlogPost podmienia na komponent.
  puzzles: Puzzle[];
};

// Każdy post to plik Markdown: data/posts/<język>/<slug>.md
// Wystarczy dodać nowy plik — zostanie wczytany automatycznie podczas budowania.
const POSTS_DIR = path.join(process.cwd(), 'data', 'posts');

const BOOK_LABELS = {
  pl: { details: 'Zobacz książkę', amazon: 'Kup na Amazon' },
  de: { details: 'Zum Buch', amazon: 'Bei Amazon kaufen' },
  en: { details: 'See the book', amazon: 'Buy on Amazon' },
};

function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Znacznik w osobnej linii: {{ksiazki slug-1 slug-2}} → siatka kart z okładkami.
function renderBookCards(slugs: string[], lang: PostLang): string {
  const t = BOOK_LABELS[lang];
  // ageRange jest zapisany po polsku („Dorośli”) — tłumaczymy go jak w katalogu.
  const ageLabels: Record<string, string> = CATALOG_STRINGS[lang].ageLabels;
  const cards = slugs
    .map((slug) => getBookBySlug(slug))
    .filter((book): book is NonNullable<typeof book> => Boolean(book))
    .map(
      (book) => `
  <div class="flex gap-4 rounded-2xl bg-white/70 p-4 shadow-sm ring-1 ring-ink/10">
    <a href="/${lang}/books/${book.slug}" class="shrink-0">
      <img src="${thumbCover(book.coverImage)}" alt="${escapeHtml(`${book.title} — ${book.subtitle}`)}" loading="lazy" class="!m-0 w-24 rounded-md shadow-cover" />
    </a>
    <div class="flex flex-col">
      <p class="!m-0 font-display font-700 leading-tight text-navy">${escapeHtml(book.title)}</p>
      <p class="!m-0 text-sm text-ink/70">${escapeHtml(book.subtitle)} · ${escapeHtml(ageLabels[book.ageRange] ?? book.ageRange)}</p>
      <div class="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-3 text-sm">
        <a href="/${lang}/books/${book.slug}" class="font-semibold text-navy underline underline-offset-4 hover:text-orange">${t.details}</a>${book.amazonUrl ? `
        <a href="${book.amazonUrl}" target="_blank" rel="noopener noreferrer sponsored" class="font-semibold text-orange underline underline-offset-4">${t.amazon}</a>` : ''}
      </div>
    </div>
  </div>`,
    )
    .join('');
  return `<div class="not-prose my-8 grid gap-4 sm:grid-cols-2">${cards}</div>`;
}

function renderMarkdown(content: string, lang: PostLang): { html: string; puzzles: Puzzle[] } {
  // [ \t]* zamiast \s* — \s zjadałoby puste linie po znaczniku i następny
  // nagłówek przyklejałby się do bloku HTML (Markdown by go nie rozpoznał).
  const withBooks = content.replace(/^\{\{ksiazki[ \t]+([^}\n]+)\}\}[ \t]*$/gm, (_, slugs: string) =>
    `\n${renderBookCards(slugs.trim().split(/\s+/), lang)}\n`,
  );
  // {{wykreslanka Temat: SŁOWO SŁOWO …}} → interaktywna plansza;
  // {{wykreslanka-en …}} to samo dla słów angielskich.
  const puzzles: Puzzle[] = [];
  const withPuzzles = withBooks.replace(
    /^\{\{wykreslanka(-en)?[ \t]+([^:}\n]+):([^}\n]+)\}\}[ \t]*$/gm,
    (_, english: string | undefined, title: string, words: string) => {
      puzzles.push(buildPuzzle(title.trim(), words.trim().split(/\s+/), Boolean(english)));
      return `\n<div data-puzzle="${puzzles.length - 1}"></div>\n`;
    },
  );
  return { html: marked.parse(withPuzzles) as string, puzzles };
}

function thumbFor(lang: PostLang, slug: string): { thumb?: string } {
  const rel = `/blog/thumbs/${lang}-${slug}.webp`;
  return fs.existsSync(path.join(process.cwd(), 'public', rel)) ? { thumb: rel } : {};
}

function findPostImage(data: Record<string, unknown>, content: string): string | undefined {
  if (typeof data.image === 'string') return data.image;
  const markdownImage = content.match(/!\[[^\]]*\]\(([^)\s]+)/);
  if (markdownImage) return markdownImage[1];
  const books = content.match(/^\{\{ksiazki[ \t]+([^}\s]+)/m);
  return books ? getBookBySlug(books[1])?.coverImage : undefined;
}

function findOgImage(data: Record<string, unknown>, content: string): string | undefined {
  if (typeof data.image === 'string') return data.image;
  const markdownImage = content.match(/!\[[^\]]*\]\(([^)\s]+)/);
  if (markdownImage) return markdownImage[1];
  const books = content.match(/^\{\{ksiazki[ \t]+([^}\s]+)/m);
  if (!books) return undefined;
  const ogPath = path.join(process.cwd(), 'public', 'og', 'books', `${books[1]}.jpg`);
  return fs.existsSync(ogPath) ? `/og/books/${books[1]}.jpg` : getBookBySlug(books[1])?.coverImage;
}

function toDateString(value: unknown): string {
  return value instanceof Date ? value.toISOString().slice(0, 10) : String(value);
}

export function getPosts(lang: PostLang): Post[] {
  const dir = path.join(POSTS_DIR, lang);
  if (!fs.existsSync(dir)) {
    return [];
  }
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), 'utf8'));
      return {
        slug: file.replace(/\.md$/, ''),
        lang,
        title: String(data.title),
        ...(data.seoTitle ? { seoTitle: String(data.seoTitle) } : {}),
        excerpt: String(data.excerpt ?? ''),
        date: toDateString(data.date),
        image: findPostImage(data, content),
        ...thumbFor(lang, file.replace(/\.md$/, '')),
        ogImage: findOgImage(data, content),
        ...renderMarkdown(content, lang),
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

// `output: 'export'` nie pozwala na pustą listę w generateStaticParams().
// Gdy w danym języku nie ma jeszcze postów, generujemy jedną stronę-zaślepkę,
// która i tak zwraca 404 (getPost jej nie znajdzie).
export const EMPTY_POST_SLUG = '_brak-postow';

export function getPostParams(lang: PostLang): { slug: string }[] {
  const slugs = getPosts(lang).map((post) => post.slug);
  return (slugs.length > 0 ? slugs : [EMPTY_POST_SLUG]).map((slug) => ({ slug }));
}

export function getAllPosts(): Post[] {
  return [...getPosts('pl'), ...getPosts('de'), ...getPosts('en')];
}

export function getPost(lang: PostLang, slug: string): Post | undefined {
  return getPosts(lang).find((post) => post.slug === slug);
}
