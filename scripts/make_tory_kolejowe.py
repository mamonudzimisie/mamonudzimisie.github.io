#!/usr/bin/env python3
"""Podgląd stron „Tory kolejowe” → public/samples/tory-kolejowe/1..8.webp.

Cztery prawdziwe rozkładówki z wnętrza KDP (6 × 9 cala): Zasady i Krok po kroku, otwarcie podróży 1
z pierwszymi trasami, trasy średnie 55–58, trudne 149–152. Okładka: scripts/okladki-z-pdf.py.
Wymaga pdftoppm.
    python3 scripts/make_tory_kolejowe.py
"""
import subprocess
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PDF = ROOT.parent / 'word-search/books/Pojedyncze/Tory/pl/Tory_pl.pdf'
SLUG = 'tory-kolejowe'
PAGES = (4, 5, 10, 11, 40, 41, 90, 91)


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
