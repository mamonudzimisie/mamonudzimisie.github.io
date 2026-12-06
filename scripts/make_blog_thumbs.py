#!/usr/bin/env python3
"""Miniatury wpisów na liście bloga, wszystkie 1200×800 (3:2) → public/blog/thumbs/<język>-<slug>.webp.

Źródło jak w data/posts/index.ts (findPostImage): `image` z nagłówka wpisu,
inaczej pierwszy obrazek z treści, inaczej książki ze znacznika {{ksiazki …}}.
- grafika szersza niż 3:2 (np. 16:9): dopełniona u góry i na dole kolorem jej brzegu,
- obraz węższy (zdjęcie pionowe, kwadrat): przycięty u góry i na dole najwyżej do 1,1:1,
  potem na rozmytym i przyciemnionym tle z tego samego obrazu,
- wpis bez obrazka: makieta książek z {{ksiazki}} jak w drzwiach serii.

Po dodaniu wpisu albo zmianie jego obrazka: python3 scripts/make_blog_thumbs.py
"""

import re
import sys
from pathlib import Path

from PIL import Image, ImageEnhance, ImageFilter, ImageStat

sys.path.insert(0, str(Path(__file__).resolve().parent))
from make_series_photos import load_books, photo  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
POSTS = ROOT / 'data' / 'posts'
OUT = ROOT / 'public' / 'blog' / 'thumbs'
TW, TH = 1200, 800


def source(text):
    front = re.match(r'^---\n(.*?)\n---\n', text, re.S)
    head, body = (front.group(1), text[front.end():]) if front else ('', text)
    image = re.search(r'^image:\s*(\S+)', head, re.M) or re.search(r'!\[[^\]]*\]\(([^)\s]+)', body)
    if image:
        return 'image', image.group(1)
    books = re.search(r'^\{\{ksiazki[ \t]+([^}]+)\}\}', body, re.M)
    return ('books', books.group(1).split()) if books else (None, None)


def edge_colour(img, top):
    band = img.crop((0, 0, img.width, 6)) if top else img.crop((0, img.height - 6, img.width, img.height))
    return tuple(int(v) for v in ImageStat.Stat(band).median)


def fit(img):
    img = img.convert('RGB')
    ratio = img.width / img.height
    if abs(ratio - TW / TH) < 0.02:
        return img.resize((TW, TH), Image.LANCZOS)
    if ratio > TW / TH:  # szersza: dopełnij u góry i na dole
        w, h = TW, round(TW / ratio)
        canvas = Image.new('RGB', (TW, TH), edge_colour(img, True))
        bottom = Image.new('RGB', (TW, TH // 2), edge_colour(img, False))
        canvas.paste(bottom, (0, TH // 2))
        canvas.paste(img.resize((w, h), Image.LANCZOS), (0, (TH - h) // 2))
        return canvas
    # węższa: najpierw zetnij nadmiar tła u góry i na dole (do 1,1:1 — książka na
    # zdjęciach leży pośrodku i mieści się w tym kadrze), resztę na rozmytym tle
    if ratio < 1.1:
        h = round(img.width / 1.1)
        img = img.crop((0, (img.height - h) // 2, img.width, (img.height - h) // 2 + h))
        ratio = img.width / img.height
    # węższa: cały obraz na rozmytym tle z niego samego
    scale = TW / img.width
    bg = img.resize((TW, round(img.height * scale)), Image.LANCZOS)
    bg = bg.crop((0, (bg.height - TH) // 2, TW, (bg.height - TH) // 2 + TH)).filter(ImageFilter.GaussianBlur(40))
    bg = ImageEnhance.Brightness(bg).enhance(0.82)
    h = TH
    w = round(h * ratio)
    bg.paste(img.resize((w, h), Image.LANCZOS), ((TW - w) // 2, 0))
    return bg


def main():
    books = {b['slug']: b for b in load_books()}
    OUT.mkdir(parents=True, exist_ok=True)
    for md in sorted(POSTS.glob('*/*.md')):
        lang, slug = md.parent.name, md.stem
        kind, value = source(md.read_text(encoding='utf-8'))
        if kind == 'image':
            thumb = fit(Image.open(ROOT / 'public' / value.lstrip('/')))
        elif kind == 'books':
            covers = [ROOT / 'public' / books[s]['coverImage'].lstrip('/') for s in value[:3] if s in books]
            thumb = photo(covers, '#ECE6DA').resize((TW, TW * 720 // 1200)) if covers else None
            if thumb is not None:
                thumb = fit(thumb)
        else:
            thumb = None
        if thumb is None:
            print(f'pomijam {lang}/{slug}: brak obrazka')
            continue
        thumb.save(OUT / f'{lang}-{slug}.webp', quality=84)
        print(f'{lang}/{slug}: {kind}')


if __name__ == '__main__':
    main()
