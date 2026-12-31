// Wygenerowane przez scripts/cover-cards.py — nie edytuj ręcznie.
// Wymiary pełnych okładek; wersja na kartę (480 px) leży w /covers/card/.
export const COVER_SIZES: Record<string, { w: number; h: number }> = {
  '/covers/cala-babcia.webp': { w: 850, h: 1203 },
  '/covers/dziennik-na-5-lat.webp': { w: 850, h: 1353 },
  '/covers/hiragana-i-katakana-w-24-dni.webp': { w: 850, h: 1101 },
  '/covers/hiszpanski-w-wykreslankach-a1-a2.webp': { w: 850, h: 1203 },
  '/covers/hiszpanski-w-wykreslankach-tom-2-a2-b1.webp': { w: 850, h: 1203 },
  '/covers/kakuro-puzzle-book-for-beginners.webp': { w: 850, h: 1100 },
  '/covers/kaligrafia.webp': { w: 850, h: 1100 },
  '/covers/killer-sudoku-400-en.webp': { w: 850, h: 1100 },
  '/covers/killer-sudoku-400.webp': { w: 850, h: 1100 },
  '/covers/large-print-sudoku-100.webp': { w: 850, h: 1100 },
  '/covers/large-print-sudoku-101.webp': { w: 850, h: 1100 },
  '/covers/large-print-sudoku-102.webp': { w: 850, h: 1100 },
  '/covers/large-print-sudoku-103.webp': { w: 850, h: 1133 },
  '/covers/meine-ersten-wortsuchratsel-stufe-1.webp': { w: 850, h: 1101 },
  '/covers/meine-ersten-wortsuchratsel-stufe-2.webp': { w: 850, h: 1101 },
  '/covers/moje-pierwsze-sudoku.webp': { w: 850, h: 1203 },
  '/covers/na-marginesie.webp': { w: 850, h: 1283 },
  '/covers/nasze-100-marzen.webp': { w: 850, h: 1353 },
  '/covers/nonogramy-zakodowane-obrazki-1.webp': { w: 850, h: 1202 },
  '/covers/piec-liter.webp': { w: 850, h: 1203 },
  '/covers/planer-adhd.webp': { w: 850, h: 1279 },
  '/covers/planer-budzetu-domowego.webp': { w: 850, h: 1279 },
  '/covers/planer-nauki.webp': { w: 850, h: 1279 },
  '/covers/spanish-word-search-beginner.webp': { w: 850, h: 1100 },
  '/covers/spanish-word-search-intermediate.webp': { w: 850, h: 1100 },
  '/covers/spanish-word-search-verbs.webp': { w: 850, h: 1100 },
  '/covers/sudoku-300-puzzles-200.webp': { w: 850, h: 1100 },
  '/covers/sudoku-300-zagadek-200.webp': { w: 850, h: 1100 },
  '/covers/sudoku-duzym-drukiem-100.webp': { w: 850, h: 1100 },
  '/covers/sudoku-duzym-drukiem-101.webp': { w: 850, h: 1100 },
  '/covers/sudoku-duzym-drukiem-102.webp': { w: 850, h: 1100 },
  '/covers/sudoku-grossdruck-100.webp': { w: 850, h: 1100 },
  '/covers/sudoku-grossdruck-103.webp': { w: 850, h: 1133 },
  '/covers/sudoku-mini-600.webp': { w: 850, h: 1202 },
  '/covers/suetterlin-lesen-und-schreiben-lernen.webp': { w: 850, h: 1101 },
  '/covers/tak-bylo-w-prl-u.webp': { w: 850, h: 1203 },
  '/covers/tory-kolejowe.webp': { w: 850, h: 1276 },
  '/covers/weihnachts-wortsuchratsel.webp': { w: 850, h: 1100 },
  '/covers/wielki-polow.webp': { w: 850, h: 1202 },
  '/covers/zdobywca-szczytow.webp': { w: 808, h: 973 },
  '/covers/znajdz-slowko-poziom-ekspert-13.webp': { w: 850, h: 1101 },
  '/covers/znajdz-slowko-poziom-latwy-6-7.webp': { w: 850, h: 1101 },
  '/covers/znajdz-slowko-poziom-latwy.webp': { w: 850, h: 1101 },
  '/covers/znajdz-slowko-poziom-sredni-7-9.webp': { w: 850, h: 1101 },
  '/covers/znajdz-slowko-poziom-trudny-10.webp': { w: 850, h: 1101 },
  '/covers/znajdz-slowko-swieta.webp': { w: 850, h: 1100 },
  '/covers/znajdz-zakresl-zapamietaj-angielski-czasowniki.webp': { w: 850, h: 1101 },
  '/covers/znajdz-zakresl-zapamietaj-niemiecki-biznesowy.webp': { w: 850, h: 1100 },
};

export const CARD_WIDTH = 480;

// Okładka na kartę: mała wersja jako src, w srcSet także 320 px (cover-thumbs.py) i pełna.
export function cardCover(src: string) {
  const size = COVER_SIZES[src];
  if (!size) return { src };
  const card = src.replace('/covers/', '/covers/card/');
  return {
    src: card,
    srcSet: `${src.replace('/covers/', '/covers/thumbs/')} 320w, ${card} ${CARD_WIDTH}w, ${src} ${size.w}w`,
    width: CARD_WIDTH,
    height: Math.round((size.h * CARD_WIDTH) / size.w),
  };
}

// Maleńka okładka (do ~100 px): miniatura 320 px ze scripts/cover-thumbs.py.
export function thumbCover(src: string) {
  return COVER_SIZES[src] ? src.replace('/covers/', '/covers/thumbs/') : src;
}
