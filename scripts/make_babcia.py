#!/usr/bin/env python3
"""Podgląd stron „Babcia wie najlepiej” → public/samples/babcia-wie-najlepiej/1..8.webp.

Strony z wnętrza (145 × 205 mm): tytuł, dedykacja, plansza, ciekawostka,
dwie plansze, rozwiązania, dyplom. Okładka: scripts/okladki-z-pdf.py.
Wymaga pdftoppm.
    python3 scripts/make_babcia.py
"""
import subprocess
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PDF = ROOT.parent / 'word-search/books/Wykreslanki_Tematyczne/Babcia/Babcia.pdf'
SLUG = 'babcia-wie-najlepiej'
PAGES = (1, 4, 5, 6, 7, 8, 97, 105)


def main() -> None:
    out = ROOT / 'public/samples' / SLUG
    out.mkdir(parents=True, exist_ok=True)
    for i, page in enumerate(PAGES, start=1):
        with tempfile.TemporaryDirectory() as tmp:
            subprocess.run(['pdftoppm', '-r', '220', '-png', '-f', str(page), '-l', str(page),
                            '-singlefile', str(PDF), f'{tmp}/p'], check=True)
            Image.open(f'{tmp}/p.png').convert('RGB').save(out / f'{i}.webp', quality=80)
    print(SLUG, len(PAGES), 'stron')


if __name__ == '__main__':
    main()
