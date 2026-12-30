import sizes from '@/data/smallImages.json';

// Tylko dla komponentów serwerowych: lista grafik nie powinna trafiać do przeglądarki.
const SIZES = sizes as unknown as Record<string, [number, number]>;

const smallWidth = (src: string) => (src.startsWith('/samples/') ? 500 : 800);

// Mniejsza wersja ze scripts/small-images.py albo pełna, gdy mniejszej nie ma.
export function smallImage(src: string): string {
  return SIZES[src] ? src.replace(/([^/]+)$/, `w${smallWidth(src)}/$1`) : src;
}

// src + srcSet + wymiary (rezerwują miejsce, zanim obrazek się wczyta).
export function responsiveImage(src: string, sizesAttr: string) {
  const size = SIZES[src];
  if (!size) return { src };
  return {
    src,
    srcSet: `${encodeURI(smallImage(src))} ${smallWidth(src)}w, ${encodeURI(src)} ${size[0]}w`,
    sizes: sizesAttr,
    width: size[0],
    height: size[1],
  };
}

// To samo dla obrazków w gotowym HTML-u wpisu.
export function responsiveHtml(html: string, sizesAttr: string, eager = false): string {
  return html.replace(/<img src="([^"]+)"/g, (tag, src: string) => {
    const r = responsiveImage(src, sizesAttr);
    if (!('srcSet' in r)) return tag;
    return `<img ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} srcset="${r.srcSet}" sizes="${r.sizes}" width="${r.width}" height="${r.height}" src="${src}"`;
  });
}
