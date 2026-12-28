#!/usr/bin/env python3
"""Grafiki do wpisu DE „Sütterlin lesen” → public/blog/suetterlin-*.webp, w stylu okładki książki.

- suetterlin-postkarte.webp  – pocztówka do odczytania (Lesestück 16; obrazek wpisu, rozwiązanie w treści),
- suetterlin-verwechslung.webp – osiem liter, które łatwo pomylić,
- suetterlin-langes-s.webp   – długie i okrągłe s w czterech słowach,
- suetterlin-alphabet.webp   – alfabet na jednej stronie (s. 135 książki).

Korzysta z narzędzi repo word-search, więc uruchamiać jego Pythonem:
    ../word-search/.venv/bin/python scripts/make_blog_suetterlin.py
"""
import sys
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT.parent / 'word-search/scripts'))

import aplus_suetterlin as A  # noqa: E402

K, INK, GREY, CARD, SERIF = A.K, A.INK, A.GREY, A.CARD, A.SERIF
OUT = ROOT / 'public/blog'


def save(body, w, h, name):
    with tempfile.TemporaryDirectory() as d:
        A.save(body, w, h, Path(d) / 'a.png')
        Image.open(f'{d}/a.png').convert('RGB').save(OUT / name, 'WEBP', quality=88, method=6)
    print(name, w, h)


def card(x, y, w, h):
    return (f'<rect x="{x + 4}" y="{y + 8}" width="{w}" height="{h}" fill="#3a2f20" fill-opacity=".34" filter="url(#sh)"/>'
            f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{CARD}"/>')


def postcard():
    b = K.txt('Können Sie das lesen?', 800, 112, 78, INK, SERIF) + card(110, 160, 1380, 690)
    for i, line in enumerate(('Liebe Grete!', 'Wir sind gut in Bad Harzburg', 'angekommen. Das Wetter ist schön,',
                              'und wir gehen jeden Tag spazieren.', 'Herzliche Grüße', 'Deine Anna')):
        # cienki obrys pogrubia pismo, żeby było czytelne na telefonie
        b += f'<g stroke="{INK}" stroke-width="1.6">{K.su(line, 180, 258 + i * 106, 72, INK)}</g>'
    return b


def confusion():
    # litera Sütterlina, co przypomina dziś, czym jest naprawdę (wg s. 9 książki)
    rows = (('e', 'n', 'e'), ('n', 'u', 'n'), ('h', 'f', 'h'), ('r', 'w', 'r'),
            ('ſ', 'f', 's (lang)'), ('s', '6', 's (rund)'), ('x', 'p', 'x'), ('k', 'R', 'k'))
    b = ''
    for i, (glyph, looks, real) in enumerate(rows):
        x, y = 40 + (i % 2) * 570, 40 + (i // 2) * 250
        b += card(x, y, 550, 225)
        b += K.su(glyph, x + 105, y + 140, 120, INK, anchor='middle')
        b += K.txt(f'sieht aus wie {looks}', x + 215, y + 92, 40, GREY, SERIF, anchor='start', style='italic')
        b += K.txt(f'ist aber {real}', x + 215, y + 152, 48, INK, SERIF, anchor='start')
    return b


def long_s():
    rows = (('sagen', 'lang am Wortanfang'), ('Fenster', 'lang im Wort'),
            ('Haus', 'rund am Wortende'), ('Haus:tür', 'rund am Ende eines Wortteils'))
    b = ''
    for i, (word, rule) in enumerate(rows):
        y = 40 + i * 200
        b += card(40, y, 1120, 178)
        b += K.su(word, 90, y + 112, 92, INK)
        b += K.txt(word.replace(':', ''), 560, y + 82, 46, INK, SERIF, anchor='start')
        b += K.txt(rule, 560, y + 132, 38, GREY, SERIF, anchor='start', style='italic')
    return b


def main():
    save(postcard(), 1600, 900, 'suetterlin-postkarte.webp')
    save(confusion(), 1200, 1055, 'suetterlin-verwechslung.webp')
    save(long_s(), 1200, 858, 'suetterlin-langes-s.webp')
    save(A.img(A.page(135, (0.6, 0.35, 8.15, 8.85)), 40, 40, 1120), 1200, 1341, 'suetterlin-alphabet.webp')


if __name__ == '__main__':
    main()
