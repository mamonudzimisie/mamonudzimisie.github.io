// Ostrzega o stronach, których tytuł przekracza ~60 znaków — tyle Google
// pokazuje w wynikach, resztę ucina. Sprawdza tylko strony do indeksu (bez
// noindex, z canonical na siebie). Nie przerywa budowania: za długi tytuł to
// wskazówka do poprawy (seo.title w data/books.ts, seoTitle w landings.ts
// albo w nagłówku wpisu), nie błąd strony.
const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, '..', 'out');
const LIMIT = 60;

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== '_next') walk(fullPath, files);
    } else if (entry.name.endsWith('.html') && entry.name !== 'index.html') {
      files.push(fullPath);
    }
  }
  return files;
}

const decode = (text) =>
  text.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

const tooLong = [];
for (const file of walk(outDir)) {
  const html = fs.readFileSync(file, 'utf8');
  const head = html.split('</head>')[0];
  if (/<meta name="robots" content="noindex/.test(head)) continue;
  const route = '/' + path.relative(outDir, file).replace(/\.html$/, '').split(path.sep).join('/');
  const canonical = head.match(/rel="canonical" href="https?:\/\/[^/"]+([^"]*)"/);
  if (!canonical || canonical[1] !== route) continue;
  const title = decode((head.match(/<title>([^<]*)<\/title>/) || [, ''])[1]);
  if ([...title].length > LIMIT) tooLong.push(`  ${[...title].length}  ${route}  „${title}”`);
}
if (tooLong.length) {
  console.warn(`check-titles: ${tooLong.length} tytuł(y) dłuższe niż ${LIMIT} znaków:\n${tooLong.join('\n')}`);
} else {
  console.log(`check-titles: wszystkie tytuły mieszczą się w ${LIMIT} znakach`);
}
