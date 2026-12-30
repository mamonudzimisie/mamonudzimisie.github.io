#!/usr/bin/env python3
"""Zdjęcia do wpisu o „Hiragana i katakana w 24 dni” → public/blog/kana-*.webp.

Prawdziwe rozkładówki z PDF-a książki (lewa strona parzysta) na blacie, jak w make_blog_czasowniki.py.
    /usr/bin/python3 scripts/make_blog_kana.py     # numpy, Pillow, pdftoppm
"""
import sys
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter

sys.path.insert(0, str(Path(__file__).resolve().parent))
import make_blog_czasowniki as C  # noqa: E402

C.PDF = C.ROOT.parent / 'word-search/books/Nauka_Jezykow/Japonski/Kana_24_Dni/Kana_24_Dni.pdf'
COVER = C.PDF.parent / 'okladka.pdf'
K = C.K
INK = (38, 62, 150)


def page(n):
    return C.render(C.PDF, n)


def grid(n):
    """Plansza 10 × 10 jako wiersze (znak, środek x, środek y)."""
    rows = {}
    for w, x0, y0, x1, y1 in C.words(n):
        if len(w) == 1 and 'ぁ' <= w <= 'ヿ' and x0 < 420 and 105 < y0 < 480:
            rows.setdefault(round((y0 + y1) / 2), []).append((w, (x0 + x1) / 2, (y0 + y1) / 2))
    rows = [sorted(r, key=lambda c: c[1]) for _, r in sorted(rows.items()) if len(r) == 10]
    assert len(rows) == 10, (n, len(rows))
    return rows


def mark(img, n, found):
    rows = grid(n)
    for word, color in found:
        hits = []
        for r in range(10):
            for c in range(10):
                for dr, dc in ((0, 1), (1, 0), (1, 1)):
                    cells = [(r + i * dr, c + i * dc) for i in range(len(word))]
                    if all(a < 10 and b < 10 for a, b in cells) and ''.join(rows[a][b][0] for a, b in cells) == word:
                        hits.append((rows[r][c], rows[cells[-1][0]][cells[-1][1]]))
        assert len(hits) == 1, (word, len(hits))
        (_, x0, y0), (_, x1, y1) = hits[0]
        layer = Image.new('RGB', img.size, 'white')
        d = ImageDraw.Draw(layer)
        rad = 11.5 * K
        d.line((x0 * K, y0 * K, x1 * K, y1 * K), fill=color, width=round(2 * rad))
        for x, y in ((x0, y0), (x1, y1)):
            d.ellipse((x * K - rad, y * K - rad, x * K + rad, y * K + rad), fill=color)
        img = ImageChops.multiply(img, layer.filter(ImageFilter.GaussianBlur(1.2)))
        for w, a, b, _, e in C.words(n):               # odhaczenie na liście z boku
            if w == word and a > 420:
                cx, cy = (a - 9) * K, (b + e) / 2 * K
                ImageDraw.Draw(img).line([(cx - 9, cy - 1), (cx - 2, cy + 8), (cx + 14, cy - 16)],
                                         fill=INK, width=6, joint='curve')
    return img


def main():
    wide = C.render(COVER, 1, 150)
    front = wide.crop((wide.width - round(8.625 * 150), round(.125 * 150),
                       wide.width - round(.125 * 150), round(11.125 * 150)))
    C.scene(page(12), page(13), 'kana-na-stole.webp', '#F3D3CC', front)
    p14 = mark(page(14), 14, [('さいこう', C.PURPLE), ('すいえい', C.GREEN), ('けしき', C.YELLOW)])
    C.scene(p14, page(15), 'kana-wykreslanki.webp', '#D5E6DA')
    C.scene(page(132), page(133), 'kana-pociag-kawiarnia.webp', '#D3E0EC')
    C.scene(page(136), page(137), 'kana-manga-imiona.webp', '#F2E2BD')
    C.crop(page(12), (30, 108, 580, 362), 'kana-kreski.webp')
    C.crop(page(133), (46, 103, 580, 322), 'kana-menu.webp')


if __name__ == '__main__':
    main()
