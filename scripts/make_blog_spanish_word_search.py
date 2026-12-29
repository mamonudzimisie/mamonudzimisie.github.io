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

Uruchomienie: python3 scripts/make_blog_spanish_word_search.py [1 2 3]
(numery tomów, których grafiki odświeżyć; bez argumentów wszystkie. Tomy 2 i 3:
strony i wycinki sprzed przebudowy 29.12.2026 - sprawdzić przed użyciem.)
"""

import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

from make_og import cover, paste_with_shadow

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public/blog'
SWS = ROOT.parent / 'word-search/books/Nauka_Jezykow/Hiszpanski/Spanish_Word_Search'
VOL = {1: SWS / 'Vol1_Beginner/Vol1_Beginner.pdf',
       2: SWS / 'Vol2_Intermediate/Vol2_Intermediate.pdf',
       3: SWS / 'Vol3_Verbs/Vol3_Verbs.pdf'}

W, H = 1600, 900

# Gładkie jasne tło i Montserrat jak na okładkach serii (Kate 1.12: kratka i Baloo/Nunito były brzydkie).
MONT = ROOT.parent / 'word-search/src/kdp/fonts'
INK = '#2B2F3A'
SOFT = '#6B7080'
TOP, BOTTOM = (250, 248, 245), (238, 235, 230)
LEVEL_COLORS = ['#7E5BA6', '#2F6E9E', '#C27A0E']      # fiolet, błękit, musztarda — jak okładki


def mont(size, weight='Bold'):
    return ImageFont.truetype(str(MONT / f'Montserrat-{weight}.ttf'), size)


def paper(w, h):
    """Delikatny pionowy gradient, bez wzoru."""
    img = Image.new('RGBA', (w, h))
    d = ImageDraw.Draw(img)
    for y in range(h):
        t = y / max(h - 1, 1)
        d.line([(0, y), (w, y)], fill=tuple(round(a + (b - a) * t) for a, b in zip(TOP, BOTTOM)) + (255,))
    return img


def series_image():
    img = paper(W, H)
    d = ImageDraw.Draw(img)
    d.text((W / 2, 118), 'Spanish Word Search', font=mont(76, 'ExtraBold'), fill=INK, anchor='ms')
    d.text((W / 2, 172), 'THREE BOOKS  ·  ONE STEP AT A TIME', font=mont(26, 'SemiBold'), fill=SOFT, anchor='ms')
    levels = [('spanish-word-search-beginner', 'BEGINNER · A1–A2', '1,431 everyday words'),
              ('spanish-word-search-intermediate', 'INTERMEDIATE · A2–B1', '1,461 more words'),
              ('spanish-word-search-verbs', 'VERBS · A2–B1', '1,256 verb forms')]
    cover_h = 520
    xs = [W / 2 - 470, W / 2, W / 2 + 470]
    cy = 228 + cover_h / 2
    for (slug, _, _), x in zip(levels, xs):
        paste_with_shadow(img, cover(slug, cover_h), (x, cy))
    d = ImageDraw.Draw(img)
    py = cy + cover_h / 2 + 58
    for (_, level, note), x, col in zip(levels, xs, LEVEL_COLORS):
        f = mont(24, 'Bold')
        tw = d.textlength(level, font=f)
        d.rounded_rectangle([x - tw / 2 - 22, py - 22, x + tw / 2 + 22, py + 22], radius=22, fill=col)
        d.text((x, py), level, font=f, fill='white', anchor='mm')
        d.text((x, py + 62), note, font=mont(28, 'Medium'), fill=INK, anchor='ms')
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
    d.text((canvas.width / 2, pad + ch + 82), caption, font=mont(30, 'SemiBold'), fill=INK, anchor='ms')
    return canvas


def save(img, name, max_w=1600):
    if img.width > max_w:
        img = img.resize((max_w, round(img.height * max_w / img.width)), Image.LANCZOS)
    path = OUT / name
    img.convert('RGB').save(path, 'WEBP', quality=88, method=6)
    print(path.relative_to(ROOT), img.size)


def main():
    vols = {int(a) for a in sys.argv[1:]} or {1, 2, 3}
    save(series_image(), 'spanish-word-search-series.webp')
    if 1 in vols:
        # cała zagadka (#50 At the Café): nagłówek, siatka, lista, „Say it!” — bez numeru strony
        save(framed([region(render(1, 54, 150), 0.03, 0.94)],
                    'One topic per page · words with English meanings · a phrase to say'),
             'spanish-word-search-page.webp', max_w=1200)
        # zbliżenie listy (#1 Family)
        save(framed([region(render(1, 5, 220), 0.622, 0.805, margin=0, threshold=250)],
                    'Every noun comes with its article: la madre · mother'),
             'spanish-word-search-word-list.webp')
        # rozwiązania: tytuł i pierwszy rząd miniatur
        save(framed([region(render(1, 92, 170), 0.03, 0.382, margin=20)],
                    'Complete solutions at the back of every book'),
             'spanish-word-search-solutions.webp', max_w=1200)
    if 2 in vols:
        # Falsos amigos (#71)
        save(framed([region(render(2, 74, 220), 0.672, 0.92, margin=0, threshold=250)],
                    'Volume 2: false friends – embarazada is not “embarrassed”'),
             'spanish-word-search-false-friends.webp')
    if 3 in vols:
        # strona gramatyki (góra) + lista form pod zagadką
        grammar = region(render(3, 5, 200), 0.03, 0.50, margin=30)
        forms = region(render(3, 6, 200), 0.672, 0.92, margin=0, threshold=250)
        save(framed([grammar, forms], 'Volume 3: a short grammar page, then the forms to find'),
             'spanish-word-search-verbs.webp')


if __name__ == '__main__':
    main()
