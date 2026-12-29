#!/usr/bin/env python3
"""Zdjęcia-makiety do „drzwi” serii na stronie głównej → public/mockups/<id>.webp.

Książki leżą na ciepłym papierowym blacie: z grubością kartek, cieniem,
połyskiem i światłem z lewej góry. Które książki i w jakiej kolejności —
tak samo jak w components/SeriesDoors.tsx: książki serii w języku strony,
bez „Wkrótce”, wyróżnione najpierw, najwyżej trzy (pierwsza leży z przodu).

Po dodaniu książki do serii albo zmianie okładki: python3 scripts/make_series_photos.py
Nowe drzwi = wpis w DOORS tutaj i pole `photo` w SeriesDoors.tsx.
"""

import re
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public' / 'mockups'
SMALL_WIDTHS = (480, 800)

# id pliku: (język strony, serie z data/series.ts, kolor blatu)
DOORS = {
    'pl-wykreslanki-dla-dzieci': ('pl', ['znajdz-slowko'], '#EFE6D6'),
    'pl-sudoku': ('pl', ['sudoku-duzy-druk', 'lamiglowki-logiczne'], '#E9E4DA'),
    'pl-klub-madrych-kapibar': ('pl', ['klub-madrych-kapibar'], '#EEE5D3'),
    'pl-wykreslanki-jezykowe': ('pl', ['wykreslanki-jezykowe'], '#E8E6DF'),
    'pl-wykreslanki-tematyczne': ('pl', ['wykreslanki-tematyczne'], '#E7E6D8'),
    'pl-nonogramy': ('pl', ['nonogramy'], '#E6E7E0'),
    'pl-lamiglowki-slowne': ('pl', ['lamiglowki-slowne'], '#ECE7DE'),
    'pl-planery': ('pl', ['planery'], '#EEE7DD'),
    'de-suchraetsel-fuer-kinder': ('de', ['meine-ersten-wortsuchratsel'], '#EFE6D6'),
    'de-raetsel-grossdruck': ('de', ['sudoku-duzy-druk', 'wykreslanki-tematyczne'], '#E9E4DA'),
    'de-handschrift': ('de', ['handschrift'], '#E9E4DA'),
    'en-large-print-sudoku': ('en', ['sudoku-duzy-druk'], '#E9E4DA'),
    'en-sudoku-variants': ('en', ['lamiglowki-logiczne'], '#E8E6DF'),
    'en-spanish-word-search': ('en', ['spanish-word-search'], '#EFE6D6'),
}

S = 2  # rysujemy w podwójnej rozdzielczości, na końcu zmniejszamy (gładkie krawędzie po obrocie)
W, H = 1200 * S, 720 * S


def load_books():
    """Pola najwyższego poziomu każdej książki (jak w make_og.py)."""
    src = (ROOT / 'data/books.ts').read_text(encoding='utf-8')
    src = src[src.index('export const books'):]
    books = []
    for block in re.split(r'\n  \{\n', src)[1:]:
        fields = dict(re.findall(r"^    (\w+): '((?:[^'\\]|\\.)*)'", block, re.M))
        fields['featured'] = 'featured: true' in block
        fields['comingSoon'] = 'comingSoon: true' in block
        books.append(fields)
    return books


def door_books(books, lang, series):
    inside = [b for b in books if b.get('series') in series and b.get('lang') == lang and not b['comingSoon']]
    inside.sort(key=lambda b: not b['featured'])  # stabilnie: wyróżnione najpierw
    return inside[:3]


def hexrgb(value):
    return tuple(int(value[i:i + 2], 16) for i in (1, 3, 5))


def diagonal(width, height):
    """0 w lewym górnym rogu, 255 w prawym dolnym."""
    yy, xx = np.mgrid[0:height, 0:width]
    return Image.fromarray((255 * np.clip(0.55 * xx / width + 0.45 * yy / height, 0, 1)).astype('uint8'), 'L')


def surface(tint):
    base = Image.new('RGB', (W, H), hexrgb(tint))
    # papierowe ziarno
    noise = Image.effect_noise((W // 2, H // 2), 22).resize((W, H)).convert('RGB')
    base = Image.blend(base, ImageChops.multiply(base, ImageEnhance.Brightness(noise).enhance(1.9)), 0.10)
    # światło z lewej góry
    light = Image.new('RGB', (W, H), (255, 252, 244))
    base = Image.composite(base, light, diagonal(W, H).point(lambda v: 150 + v * 105 // 255))
    # winieta
    vign = Image.new('L', (W, H), 0)
    ImageDraw.Draw(vign).ellipse((-W * 0.25, -H * 0.35, W * 1.15, H * 1.25), fill=255)
    vign = vign.filter(ImageFilter.GaussianBlur(160 * S))
    return Image.composite(base, Image.blend(base, Image.new('RGB', (W, H), (90, 80, 70)), 0.22), vign)


def book(cover_path, height):
    cov = Image.open(cover_path).convert('RGB')
    w = round(cov.width * height / cov.height)
    cov = cov.resize((w, height), Image.LANCZOS)
    t = max(6, height // 70)  # grubość bloku kartek
    img = Image.new('RGBA', (w + t, height + t), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    for i in range(t):  # prawa i dolna krawędź kartek w delikatne paski
        c = 236 - (i % 2) * 10 - i * 2
        d.line([(w + i, i + 2), (w + i, height + i)], fill=(c, c - 3, c - 8, 255))
        d.line([(i + 2, height + i), (w + i, height + i)], fill=(c, c - 3, c - 8, 255))
    # połysk od lewej góry i lekki cień przy grzbiecie
    face = Image.composite(Image.new('RGB', (w, height), 'white'), cov,
                           diagonal(w, height).point(lambda v: max(0, 70 - v) // 2))
    spine = Image.new('L', (w, height), 0)
    ImageDraw.Draw(spine).rectangle((0, 0, max(3, w // 60), height), fill=60)
    face = Image.composite(Image.new('RGB', (w, height), (40, 35, 30)), face, spine.filter(ImageFilter.GaussianBlur(3 * S)))
    img.paste(face, (0, 0))
    return img


def place(canvas, img, cx, cy, angle):
    rotated = img.rotate(angle, resample=Image.BICUBIC, expand=True)
    x, y = int(cx - rotated.width / 2), int(cy - rotated.height / 2)
    alpha = rotated.split()[3]
    for (dx, dy), blur, opacity in (((14 * S, 22 * S), 26 * S, 0.38), ((3 * S, 5 * S), 5 * S, 0.30)):
        shadow = Image.new('L', canvas.size, 0)
        shadow.paste(alpha, (x + dx, y + dy))
        shadow = shadow.filter(ImageFilter.GaussianBlur(blur)).point(lambda v: int(v * opacity))
        canvas.paste(Image.new('RGB', canvas.size, (45, 38, 30)), (0, 0), shadow)
    canvas.paste(rotated, (x, y), rotated)


def photo(covers, tint):
    canvas = surface(tint)
    height = int(H * 0.74)
    front, rest = covers[0], covers[1:]
    if not rest:
        place(canvas, book(front, height), W * 0.5, H * 0.5, -4)
    elif len(rest) == 1:
        place(canvas, book(rest[0], int(height * 0.92)), W * 0.62, H * 0.5, -6)
        place(canvas, book(front, height), W * 0.40, H * 0.51, 3)
    else:
        place(canvas, book(rest[0], int(height * 0.9)), W * 0.30, H * 0.50, 7)
        place(canvas, book(rest[1], int(height * 0.9)), W * 0.70, H * 0.50, -6)
        place(canvas, book(front, height), W * 0.50, H * 0.52, -1.5)
    return canvas.resize((W // S, H // S), Image.LANCZOS)


def small_versions(path):
    """Wersje na telefon i małe karty: public/mockups/480 i /800 (srcSet w SeriesDoors.tsx)."""
    im = Image.open(path).convert('RGB')
    for width in SMALL_WIDTHS:
        dst = OUT / str(width) / path.name
        dst.parent.mkdir(parents=True, exist_ok=True)
        im.resize((width, round(im.height * width / im.width)), Image.LANCZOS).save(dst, quality=84, method=6)


def main():
    books = load_books()
    OUT.mkdir(parents=True, exist_ok=True)
    for door_id, (lang, series, tint) in DOORS.items():
        chosen = door_books(books, lang, series)
        if not chosen:
            print(f'pomijam {door_id}: brak książek')
            continue
        covers = [ROOT / 'public' / b['coverImage'].lstrip('/') for b in chosen]
        photo(covers, tint).save(OUT / f'{door_id}.webp', quality=86)
        small_versions(OUT / f'{door_id}.webp')
        print(f'{door_id}: {", ".join(b["slug"] for b in chosen)}')


if __name__ == '__main__':
    main()
