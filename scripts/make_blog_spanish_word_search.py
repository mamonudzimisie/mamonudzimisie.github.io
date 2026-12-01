#!/usr/bin/env python3
"""Grafiki do wpisu EN o serii Spanish Word Search → public/blog/.

- spanish-word-search-series.webp — trzy okładki od Beginner do Verbs,
- spanish-word-search-page.webp — cała zagadka (siatka + lista) z tomu 1,
- spanish-word-search-word-list.webp — zbliżenie listy słów (tom 1),
- spanish-word-search-false-friends.webp — zbliżenie listy „Falsos amigos” (tom 2),
- spanish-word-search-verbs.webp — strona gramatyki i lista form (tom 3),
- spanish-word-search-solutions.webp — górna część strony rozwiązań.

Zbliżenia zamiast całych stron, żeby tekst był czytelny na blogu.
Strony renderowane z PDF-ów książek (wymaga pdftoppm).

Uruchomienie: python3 scripts/make_blog_spanish_word_search.py
"""

import subprocess
import tempfile
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

from make_og import GRID, INK, NAVY, ORANGE, PAPER, body, cover, display, paste_with_shadow

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public/blog'
SWS = ROOT.parent / 'word-search/books/Nauka_Jezykow/Hiszpanski/Spanish_Word_Search'
VOL = {1: SWS / 'Vol1_Beginner/Vol1_Beginner.pdf',
       2: SWS / 'Vol2_Intermediate/Vol2_Intermediate.pdf',
       3: SWS / 'Vol3_Verbs/Vol3_Verbs.pdf'}

W, H = 1600, 900


def paper(w, h):
    grid = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    gd = ImageDraw.Draw(grid)
    for x in range(0, w, 28):
        gd.line([(x, 0), (x, h)], fill=GRID)
    for y in range(0, h, 28):
        gd.line([(0, y), (w, y)], fill=GRID)
    return Image.alpha_composite(Image.new('RGBA', (w, h), PAPER), grid)


def series_image():
    img = paper(W, H)
    d = ImageDraw.Draw(img)
    d.text((W / 2, 112), 'Spanish Word Search', font=display(78), fill=NAVY, anchor='ms')
    d.text((W / 2, 168), 'Learn Spanish the Fun Way · three books, one step at a time',
           font=body(34, 'Bold'), fill='#3B7A57', anchor='ms')
    levels = [('spanish-word-search-beginner', 'Beginner', 'A1–A2 · 1,431 everyday words'),
              ('spanish-word-search-intermediate', 'Intermediate', 'A2–B1 · 1,461 more words'),
              ('spanish-word-search-verbs', 'Verbs', 'A2–B1 · 1,256 verb forms')]
    cover_h = 500
    xs = [W / 2 - 480, W / 2, W / 2 + 480]
    cy = 210 + cover_h / 2 + 20
    for (slug, _, _), x in zip(levels, xs):
        paste_with_shadow(img, cover(slug, cover_h), (x, cy))
    d = ImageDraw.Draw(img)
    ay = cy + cover_h / 2 + 52
    d.line([(xs[0] - 150, ay), (xs[2] + 170, ay)], fill=ORANGE, width=6)
    d.polygon([(xs[2] + 196, ay), (xs[2] + 166, ay - 16), (xs[2] + 166, ay + 16)], fill=ORANGE)
    for (_, level, note), x in zip(levels, xs):
        d.ellipse([x - 13, ay - 13, x + 13, ay + 13], fill=ORANGE)
        d.text((x, ay + 58), level, font=display(44), fill=NAVY, anchor='ms')
        d.text((x, ay + 98), note, font=body(28), fill=INK, anchor='ms')
    return img


def render(vol, page, dpi):
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run(['pdftoppm', '-f', str(page), '-l', str(page), '-r', str(dpi), '-png',
                        '-singlefile', str(VOL[vol]), f'{tmp}/p'], check=True)
        return Image.open(f'{tmp}/p.png').convert('RGBA')


def region(page, y0, y1, margin=40, threshold=235):
    """Wycinek strony między ułamkami wysokości y0–y1, przycięty do treści
    (piksele ciemniejsze niż `threshold` — szare tło listy też się liczy)."""
    w, h = page.size
    band = page.crop((0, int(h * y0), w, int(h * y1)))
    mask = band.convert('L').point(lambda v: 255 if v < threshold else 0)
    l, t, r, b = mask.getbbox()
    return band.crop((max(l - margin, 0), max(t - margin, 0), min(r + margin, w), b + margin))


def framed(crops, caption, gap=50):
    """Wycinki obok siebie na papierze, z cieniem i podpisem pod spodem."""
    pad, caption_h = 70, 80
    cw = sum(c.width for c in crops) + gap * (len(crops) - 1)
    ch = max(c.height for c in crops)
    canvas = paper(cw + 2 * pad, ch + 2 * pad + caption_h)
    shadow = Image.new('RGBA', canvas.size, (0, 0, 0, 0))
    sd = ImageDraw.Draw(shadow)
    x = pad
    for c in crops:
        sd.rectangle([x + 6, pad + 14, x + c.width - 6, pad + c.height + 6], fill=(46, 42, 38, 90))
        x += c.width + gap
    canvas = Image.alpha_composite(canvas, shadow.filter(ImageFilter.GaussianBlur(16)))
    x = pad
    for c in crops:
        canvas.alpha_composite(c, (x, pad))
        x += c.width + gap
    d = ImageDraw.Draw(canvas)
    d.text((canvas.width / 2, pad + ch + 84), caption, font=body(34, 'Bold'), fill=NAVY, anchor='ms')
    return canvas


def save(img, name, max_w=1600):
    if img.width > max_w:
        img = img.resize((max_w, round(img.height * max_w / img.width)), Image.LANCZOS)
    path = OUT / name
    img.convert('RGB').save(path, 'WEBP', quality=88, method=6)
    print(path.relative_to(ROOT), img.size)


def main():
    save(series_image(), 'spanish-word-search-series.webp')
    # cała zagadka tomu 1 (#50 At the Café): nagłówek, siatka, lista — bez numeru strony
    save(framed([region(render(1, 53, 150), 0.03, 0.92)],
                'One topic per page · 15 × 15 grid · words with English meanings'),
         'spanish-word-search-page.webp', max_w=1200)
    # zbliżenie listy (tom 1, #1 Family)
    save(framed([region(render(1, 4, 220), 0.685, 0.92, margin=10)],
                'Every noun comes with its article: la madre · mother'),
         'spanish-word-search-word-list.webp')
    # Falsos amigos (tom 2, #71)
    save(framed([region(render(2, 74, 220), 0.685, 0.92, margin=10)],
                'Volume 2: false friends – embarazada is not “embarrassed”'),
         'spanish-word-search-false-friends.webp')
    # tom 3: strona gramatyki (góra) + lista form pod zagadką
    grammar = region(render(3, 5, 200), 0.03, 0.50, margin=30)
    forms = region(render(3, 6, 200), 0.685, 0.92, margin=10)
    save(framed([grammar, forms], 'Volume 3: a short grammar page, then the forms to find'),
         'spanish-word-search-verbs.webp')
    # rozwiązania tomu 1: tytuł i pierwszy rząd miniatur
    save(framed([region(render(1, 91, 170), 0.03, 0.382, margin=20)],
                'Complete solutions at the back of every book'),
         'spanish-word-search-solutions.webp', max_w=1200)


if __name__ == '__main__':
    main()
