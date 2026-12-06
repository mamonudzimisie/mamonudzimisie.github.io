#!/usr/bin/env python3
"""Grafiki do wpisu o „Babcia wie najlepiej” → public/blog/.

- babcia-zamknieta.webp: zamknięta książka na koronkowym obrusie, z herbatą i bzem,
- babcia-otwarta.webp: otwarta rozkładówka (ciekawostka | plansza) na tym samym stole —
  dwa osobne zdjęcia (Kate 2026-12-06), sceny z word-search scripts/pin_babcia.py
  (tła tlo-babcia-a/b.png z ChatGPT),
- babcia-miniatura.webp: zamknięta książka 600 × 800 na listę wpisów,
- babcia-plansza.webp: plansza „Robótki ręczne” w trakcie rozwiązywania
  (kilka słów zakreślonych, odhaczonych na liście),
- babcia-ciekawostka.webp: strona „Czy wiesz, że…” o wigilijnym karpiu,
- babcia-dedykacja-dyplom.webp: strona „Dla Babci” i dyplom obok siebie.

Strony są renderowane z PDF-u książki (pdftoppm); położenie liter i słów
z pdftotext -bbox, więc zakreślenia trafiają w prawdziwe słowa planszy.
Wymaga numpy (scena z pin_babcia.py), więc systemowy Python:
    python3 scripts/make_blog_babcia.py
"""

import re
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public/blog'
WS = ROOT.parent / 'word-search'
PDF = WS / 'books/Wykreslanki_Tematyczne/Babcia/Babcia.pdf'
sys.path.insert(0, str(WS / 'scripts'))

import pin_babcia  # noqa: E402

DPI = 300
S = DPI / 72  # piksele na punkt

BG = '#EFE6EE'          # jasna śliwka
SHADOW = (74, 44, 79)
MARKER = (201, 179, 224)  # liliowy zakreślacz (YARN z palety „sliwka”)
PEN = (74, 44, 79)

PUZZLE_PAGE = 19            # „Robótki ręczne”
FOUND = ['SWETER', 'DRUTY', 'KŁĘBEK', 'SZALIK', 'HAFT']
FACT_PAGE = 16              # wigilijny karp
DEDICATION_PAGE, DIPLOMA_PAGE = 3, 105


def render(page):
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run(['pdftoppm', '-f', str(page), '-l', str(page), '-r', str(DPI), '-png',
                        '-singlefile', str(PDF), f'{tmp}/p'], check=True)
        return Image.open(f'{tmp}/p.png').convert('RGB')


def words(page):
    """[(tekst, x0, y0, x1, y1)] w punktach, z pdftotext -bbox."""
    html = subprocess.run(['pdftotext', '-bbox', '-f', str(page), '-l', str(page), str(PDF), '-'],
                          check=True, capture_output=True, text=True).stdout
    pat = r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">([^<]*)</word>'
    return [(t, float(a), float(b), float(c), float(d)) for a, b, c, d, t in re.findall(pat, html)]


def grid_cells(ws):
    """Siatka planszy: {(wiersz, kolumna): (litera, środek x, środek y)}."""
    letters = [w for w in ws if len(w[0]) == 1 and w[0].isupper()]
    rows = {}
    for t, x0, y0, x1, y1 in letters:
        rows.setdefault(round(y0), []).append((t, (x0 + x1) / 2, (y0 + y1) / 2))
    rows = [sorted(r, key=lambda c: c[1]) for _, r in sorted(rows.items()) if len(r) >= 10]
    return {(i, j): c for i, r in enumerate(rows) for j, c in enumerate(r)}


def find(cells, word):
    """Pierwsza i ostatnia komórka słowa w jednym z 8 kierunków."""
    for (r, c) in cells:
        for dr in (-1, 0, 1):
            for dc in (-1, 0, 1):
                if (dr, dc) == (0, 0):
                    continue
                path = [(r + dr * k, c + dc * k) for k in range(len(word))]
                if all(p in cells and cells[p][0] == ch for p, ch in zip(path, word)):
                    return cells[path[0]], cells[path[-1]]
    raise SystemExit(f'Nie ma słowa {word} na stronie {PUZZLE_PAGE}')


def solving(page):
    """Plansza w trakcie rozwiązywania: zakreślone i odhaczone słowa z FOUND."""
    img = render(page)
    ws = words(page)
    cells = grid_cells(ws)
    step = abs(cells[(0, 1)][1] - cells[(0, 0)][1])
    mask = Image.new('L', img.size, 0)
    md = ImageDraw.Draw(mask)
    width = round(step * 0.78 * S)
    for word in FOUND:
        (_, xa, ya), (_, xb, yb) = find(cells, word)
        a, b = (xa * S, ya * S), (xb * S, yb * S)
        md.line([a, b], fill=255, width=width)
        for x, y in (a, b):
            md.ellipse([x - width / 2, y - width / 2, x + width / 2, y + width / 2], fill=255)
    color = Image.new('RGB', img.size, MARKER)
    img = Image.composite(ImageChops.multiply(img, color), img, mask)

    # ptaszki w kratkach listy: kratka stoi tuż przed słowem
    d = ImageDraw.Draw(img)
    grid_bottom = max(c[2] for c in cells.values())
    for t, x0, y0, x1, y1 in ws:
        if t in FOUND and y0 > grid_bottom + 10:
            h = y1 - y0
            bx, by = x0 - h * 0.62, (y0 + y1) / 2
            pts = [(bx - h * 0.28, by - h * 0.02), (bx - h * 0.05, by + h * 0.26), (bx + h * 0.42, by - h * 0.45)]
            d.line([(x * S, y * S) for x, y in pts], fill=PEN, width=round(1.6 * S), joint='curve')
    return img


def card(page_img, width):
    img = page_img.resize((width, round(page_img.height * width / page_img.width)), Image.LANCZOS)
    pad = 44
    canvas = Image.new('RGB', (img.width + 2 * pad, img.height + 2 * pad), BG)
    sh = Image.new('L', canvas.size, 0)
    ImageDraw.Draw(sh).rectangle([pad + 4, pad + 10, pad + img.width - 4, pad + img.height + 4], fill=70)
    canvas = Image.composite(Image.new('RGB', canvas.size, SHADOW), canvas, sh.filter(ImageFilter.GaussianBlur(14)))
    canvas.paste(img, (pad, pad))
    return canvas


def side_by_side(a, b, width):
    """Dwie strony obok siebie, każda na własnej karcie z cieniem."""
    pad, w1 = 44, round(width / 2)
    ca, cb = card(a, w1), card(b, w1)
    out = Image.new('RGB', (ca.width + cb.width - pad, max(ca.height, cb.height)), BG)
    out.paste(ca, (0, 0))
    out.paste(cb, (ca.width - pad, 0))
    return out


def save(img, name, quality=84):
    path = OUT / name
    img.convert('RGB').save(path, 'WEBP', quality=quality, method=6)
    print(path.relative_to(ROOT), img.size)


if __name__ == '__main__':
    closed = pin_babcia.scene_closed()            # 1024 x 1536
    save(closed.crop((0, 230, 1024, 1440)), 'babcia-zamknieta.webp')
    thumb = closed.crop((0, 150, 1024, 1515))      # 3:4 jak inne miniatury wpisów
    save(thumb.resize((600, 800), Image.LANCZOS), 'babcia-miniatura.webp')
    save(pin_babcia.scene_open().crop((0, 420, 1024, 1290)), 'babcia-otwarta.webp')
    save(card(solving(PUZZLE_PAGE), 1000), 'babcia-plansza.webp')
    save(card(render(FACT_PAGE), 1000), 'babcia-ciekawostka.webp')
    save(side_by_side(render(DEDICATION_PAGE), render(DIPLOMA_PAGE), 1300), 'babcia-dedykacja-dyplom.webp')
