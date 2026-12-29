#!/usr/bin/env python3
"""Zdjęcia do wpisu o angielskich czasownikach nieregularnych → public/blog/czasowniki-*.webp.

Prawdziwe strony z PDF-a książki (repo word-search) ułożone na blacie: rozłożona książka
z wygięciem kartek, światłem i cieniem, w kilku miejscach zakreślona markerem.
    /usr/bin/python3 scripts/make_blog_czasowniki.py     # numpy, Pillow, pdftoppm
"""
import re
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter

sys.path.insert(0, str(Path(__file__).resolve().parent))
import make_series_photos as M  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public/blog'
PDF = ROOT.parent / 'word-search/books/Nauka_Jezykow/Angielski/Angielski_Czasowniki/Angielski_Czasowniki.pdf'
COVER = PDF.parent / 'okladka.pdf'
DPI = 220
K = DPI / 72
PURPLE, GREEN, YELLOW = (190, 170, 250), (150, 232, 165), (255, 226, 92)


def render(pdf, page, dpi=DPI):
    with tempfile.TemporaryDirectory() as d:
        subprocess.run(['pdftoppm', '-r', str(dpi), '-f', str(page), '-l', str(page), '-png', '-singlefile',
                        str(pdf), f'{d}/p'], check=True)
        return Image.open(f'{d}/p.png').convert('RGB')


def words(page):
    html = subprocess.run(['pdftotext', '-f', str(page), '-l', str(page), '-bbox', str(PDF), '-'],
                          check=True, capture_output=True, text=True).stdout
    return [(w, *map(float, box)) for *box, w in
            re.findall(r'<word xMin="(.*?)" yMin="(.*?)" xMax="(.*?)" yMax="(.*?)">(.*?)</word>', html)]


def marker(img, box, color):
    """Pociągnięcie zakreślaczem: mnożenie, więc litery zostają czarne."""
    x0, y0, x1, y1 = (v * K for v in box)
    layer = Image.new('RGB', img.size, 'white')
    d = ImageDraw.Draw(layer)
    d.rounded_rectangle((x0, y0 + 2, x1, y1 - 2), radius=(y1 - y0) * 0.33, fill=color)
    return ImageChops.multiply(img, layer.filter(ImageFilter.GaussianBlur(1.2)))


def grid(page):
    """Plansza jako wiersze liter ze współrzędnymi."""
    rows = {}
    for w, x0, y0, x1, y1 in words(page):
        if len(w) == 1 and w.isalpha() and w.isupper() and y0 > 105:
            rows.setdefault(round(y0), []).append((w, x0, y0, x1, y1))
    return [sorted(r, key=lambda c: c[1]) for _, r in sorted(rows.items()) if len(r) == 22]


def mark_words(img, page, found):
    rows = grid(page)
    for word, color in found:
        for r in rows:
            i = ''.join(c[0] for c in r).find(word)
            if i >= 0:
                a, b = r[i], r[i + len(word) - 1]
                img = marker(img, (a[1] - 5, a[2] - 2, b[3] + 5, b[4] + 2), color)
                break
        else:
            raise SystemExit(f'{word}: nie ma go poziomo na str. {page}')
    return img


def tick(img, page, verbs):
    """Odhaczone kwadraciki przy czasownikach (pierwsza kolumna listy)."""
    d = ImageDraw.Draw(img)
    for w, x0, y0, x1, y1 in words(page):
        if w in verbs and x0 < 115 and y0 < 660:
            cx, cy = (x0 - 15) * K, (y0 + y1) / 2 * K
            d.line([(cx - 9, cy - 1), (cx - 2, cy + 8), (cx + 14, cy - 16)], fill=(38, 62, 150), width=6, joint='curve')
    return img


def open_book(left, right, height):
    """Dwie strony obok siebie: kartki lekko opadają ku grzbietowi, z cieniem w środku."""
    w = round(left.width * height / left.height)
    spread = Image.new('RGB', (2 * w, height), 'white')
    spread.paste(left.resize((w, height), Image.LANCZOS), (0, 0))
    spread.paste(right.resize((w, height), Image.LANCZOS), (w, 0))
    a = np.asarray(spread).astype(np.float32)
    x = np.arange(2 * w)
    dist = np.abs(x - w + 0.5) / w                     # 0 przy grzbiecie, 1 na brzegu
    # papier: ciepła biel, cień przy grzbiecie, światło z lewej góry
    shade = 1 - 0.42 * np.exp(-dist / 0.022) - 0.16 * np.exp(-dist / 0.13)
    shade -= np.where(x < w, 0.0, 0.025)
    yy = np.linspace(0, 1, height)[:, None]
    a *= (shade[None, :] * (1 - 0.05 * yy))[..., None]
    a *= np.array([1.0, 0.988, 0.962])
    # wygięcie: kolumny przesunięte w dół przy grzbiecie
    drop = height * 0.016 * np.exp(-dist / 0.16)
    pad, t = round(height * 0.03), 14 * M.S // 2
    out = np.zeros((height + pad + t, 2 * w + 2 * t, 4), np.float32)
    for i in range(t, 0, -2):                          # brzegi kartek pod spodem
        c = 238 - i * 2 - (i // 2 % 2) * 12
        for col in range(2 * w):
            y0 = int(drop[col])
            out[y0 + i:y0 + i + height, t + col + (-i if col < w else i)] = (c, c - 3, c - 9, 255)
    src = np.arange(height)
    for col in range(2 * w):
        s, f = divmod(drop[col], 1)
        s = int(s)
        column = a[:, col]
        moved = column * (1 - f) + np.vstack([column[:1], column[:-1]]) * f
        out[src + s, t + col, :3] = moved
        out[src + s, t + col, 3] = 255
    return Image.fromarray(out.clip(0, 255).astype('uint8'), 'RGBA')


def pencil(length):
    h = round(length * 0.05)
    img = Image.new('RGBA', (length, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    a, b, c = round(length * 0.09), round(length * 0.90), round(length * 0.95)
    for i, col in enumerate(('#EDB956', '#E2A33A', '#C98B2A')):
        d.rectangle((a, i * h // 3, b, (i + 1) * h // 3), fill=col)
    d.polygon([(a, 0), (0, h // 2), (a, h)], fill='#F1D9B5')
    d.polygon([(a // 3, h // 2 - h // 6), (0, h // 2), (a // 3, h // 2 + h // 6)], fill='#2E2A26')
    d.rectangle((b, 0, c, h), fill='#B9B4AC')
    d.rounded_rectangle((c, 0, length - 1, h - 1), radius=h // 3, fill='#D98A8A')
    return img


def scene(left, right, name, tint, cover=None, angle=-1.6):
    M.W, M.H = 1500 * M.S, 1000 * M.S
    canvas = M.surface(tint)
    if cover is not None:
        with tempfile.TemporaryDirectory() as d:
            cover.save(f'{d}/c.png')
            M.place(canvas, M.book(f'{d}/c.png', round(M.H * 0.80)), M.W * 0.205, M.H * 0.44, 7)
        cx, cy, h = 0.585, 0.53, 0.76
    else:
        cx, cy, h = 0.5, 0.5, 0.86
    M.place(canvas, open_book(left, right, round(M.H * h)), M.W * cx, M.H * cy, angle)
    M.place(canvas, pencil(round(M.W * 0.27)), M.W * (cx + 0.10), M.H * 0.945, 7)
    canvas.resize((1500, 1000), Image.LANCZOS).save(OUT / name, quality=86, method=6)
    print(name)


def crop(img, page_box, name, width=1200):
    """Fragment strony do czytania na telefonie (współrzędne w punktach PDF)."""
    c = img.crop(tuple(round(v * K) for v in page_box))
    c = ImageChops.multiply(c, Image.new('RGB', c.size, (255, 253, 248)))
    c.resize((width, round(c.height * width / c.width)), Image.LANCZOS).save(OUT / name, quality=88, method=6)
    print(name)


def main():
    wide = render(COVER, 1, 150)
    front = wide.crop((wide.width - round(8.625 * 150), round(0.125 * 150), wide.width - round(0.125 * 150), round(11.125 * 150)))
    p14 = mark_words(render(PDF, 14), 14, [('DRANK', PURPLE), ('BROKE', GREEN), ('FROZE', YELLOW), ('FORGOT', PURPLE)])
    p15 = render(PDF, 15)
    crop(p15, (52, 32, 596, 479), 'czasowniki-rodziny.webp')
    tick(p15, 15, {'drink', 'break', 'freeze', 'forget'})
    scene(p14, p15, 'czasowniki-na-stole.webp', '#D9D4EA', front)
    p53 = render(PDF, 53)
    crop(p53, (52, 32, 596, 393), 'czasowniki-zdania.webp')
    scene(render(PDF, 52), p53, 'czasowniki-rozkladowka.webp', '#D5E6DA')


if __name__ == '__main__':
    main()
