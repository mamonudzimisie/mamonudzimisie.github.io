// GitHub Pages nie umie przekierowań 301, więc pod starym adresem zostawiamy
// statyczną stronę z natychmiastowym meta refresh i canonical do nowego adresu.
// Google traktuje taki refresh z opóźnieniem 0 jak trwałe przekierowanie.
// Nowe przekierowanie = nowy wpis w REDIRECTS (stara ścieżka bez .html → nowa).
// Uruchamiany przed add-slash-pages, który dorobi wersję z ukośnikiem na końcu.
const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, '..', 'out');
const siteUrl = fs
  .readFileSync(path.join(__dirname, '..', 'lib', 'site.ts'), 'utf8')
  .match(/SITE_URL = '([^']+)'/)[1];

const REDIRECTS = {
  // 2026-12-06: dwie strony o sudoku konkurowały ze sobą; treść scalona w /pl/sudoku.
  '/pl/sudoku-i-warianty': '/pl/sudoku',
  // 2026-12-06: nowy tytuł książki „Babcia wie najlepiej” → „Cała babcia” (Kate).
  '/pl/books/babcia-wie-najlepiej': '/pl/books/cala-babcia',
  '/pl/blog/babcia-wie-najlepiej-prezent-na-dzien-babci': '/pl/blog/cala-babcia-prezent-na-dzien-babci',
  // 2026-12-06: seria ze stroną docelową nie ma już osobnej podstrony /seria/<id>
  // (te same książki pod dwoma adresami) — patrz seriesHasLanding.
  '/pl/seria/wykreslanki-tematyczne': '/pl/wykreslanki-tematyczne',
  '/pl/seria/wykreslanki-jezykowe': '/pl/wykreslanki-jezykowe',
  '/pl/seria/planery': '/pl/planery',
  '/en/series/spanish-word-search': '/en/spanish-word-search',
};

for (const [from, to] of Object.entries(REDIRECTS)) {
  const file = path.join(outDir, `${from.slice(1)}.html`);
  if (fs.existsSync(file)) throw new Error(`add-redirects: ${from} jest prawdziwą stroną, nie przekierowaniem`);
  const url = `${siteUrl}${to}`;
  const html = `<!DOCTYPE html><html lang="pl"><head><meta charset="utf-8"><title>Przeniesiono</title>`
    + `<link rel="canonical" href="${url}">`
    + `<meta http-equiv="refresh" content="0; url=${to}"></head>`
    + `<body><p><a href="${to}">${url}</a></p></body></html>\n`;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}
console.log(`add-redirects: ${Object.keys(REDIRECTS).length} przekierowanie(a)`);
