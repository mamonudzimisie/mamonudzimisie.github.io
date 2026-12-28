#!/usr/bin/env python3
"""Podgląd stron „Sütterlin lesen und schreiben lernen” → public/samples/<slug>/1..8.webp.

Cztery rozkładówki z wnętrza (8,5 × 11 cala): alfabet i pary mylone, litery h i k,
list z 1932 r., wykreślanki. Okładka: scripts/okladki-z-pdf.py. Wymaga pdftoppm.
    python3 scripts/make_suetterlin.py
"""
import subprocess
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PDF = ROOT.parent / 'word-search/books/Kaligrafia/Suetterlin/Suetterlin.pdf'
SLUG = 'suetterlin-lesen-und-schreiben-lernen'
PAGES = (8, 9, 28, 29, 88, 89, 122, 123)


def main() -> None:
    out = ROOT / 'public/samples' / SLUG
    out.mkdir(parents=True, exist_ok=True)
    for i, page in enumerate(PAGES, start=1):
        with tempfile.TemporaryDirectory() as tmp:
            subprocess.run(['pdftoppm', '-r', '150', '-png', '-f', str(page), '-l', str(page),
                            '-singlefile', str(PDF), f'{tmp}/p'], check=True)
            Image.open(f'{tmp}/p.png').convert('RGB').save(out / f'{i}.webp', quality=80)
    print(SLUG, len(PAGES), 'stron')


if __name__ == '__main__':
    main()
