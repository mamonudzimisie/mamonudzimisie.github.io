#!/usr/bin/env python3
"""Mniejsze wersje grafik na telefon + data/smallImages.json.

- public/blog/*.webp          → public/blog/w800/<plik>          (grafiki we wpisach),
- public/blog/thumbs/*.webp   → public/blog/thumbs/w800/<plik>   (lista wpisów),
- public/samples/<slug>/*.webp → public/samples/<slug>/w500/<plik> (pasek stron na
  stronie książki; powiększenie i książka do przewracania biorą pełne strony).

data/smallImages.json: wymiary pełnych grafik, które mają mniejszą wersję.
Strona sięga po mniejszą tylko wtedy, gdy grafika jest na tej liście, więc nowy
plik bez uruchomienia skryptu działa, tylko waży więcej.

Uruchom po dodaniu albo podmianie grafiki wpisu, miniatury albo stron książki:

    python3 scripts/small-images.py
"""
import json
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / 'public'
SETS = [('blog/*.webp', 800, 80), ('blog/thumbs/*.webp', 800, 78), ('samples/*/*.webp', 500, 80)]


def shrink(job):
    path, width, quality = job
    out = path.parent / f'w{width}' / path.name
    im = Image.open(path)
    w, h = im.size
    if w <= width:
        out.unlink(missing_ok=True)
        return None
    out.parent.mkdir(exist_ok=True)
    im.convert('RGB').resize((width, round(h * width / w)), Image.LANCZOS).save(
        out, 'WEBP', quality=quality, method=6)
    if out.stat().st_size >= path.stat().st_size:  # nic nie daje: zostaje pełna
        out.unlink()
        return None
    return '/' + path.relative_to(PUBLIC).as_posix(), [w, h], path.stat().st_size, out.stat().st_size


def main() -> None:
    jobs = [(p, width, q) for pattern, width, q in SETS for p in sorted(PUBLIC.glob(pattern))]
    with ProcessPoolExecutor(8) as pool:
        done = [r for r in pool.map(shrink, jobs, chunksize=8) if r]
    sizes = {src: size for src, size, _, _ in done}
    for pattern, width, _ in SETS:  # mniejsze wersje usuniętych grafik
        for old in PUBLIC.glob(pattern.replace('*.webp', f'w{width}/*.webp')):
            if '/' + (old.parent.parent / old.name).relative_to(PUBLIC).as_posix() not in sizes:
                old.unlink()
    (ROOT / 'data/smallImages.json').write_text(
        '{\n' + ',\n'.join(f'{json.dumps(k, ensure_ascii=False)}: {json.dumps(v)}'
                           for k, v in sorted(sizes.items())) + '\n}\n', encoding='utf-8')
    print(f'{len(done)} grafik: {sum(d[2] for d in done) // 1024} KB → {sum(d[3] for d in done) // 1024} KB')


if __name__ == '__main__':
    main()
