#!/usr/bin/env python3
"""Podgląd stron „Pięć liter” → public/samples/piec-liter/1..8.webp.

Cztery prawdziwe rozkładówki z wnętrza (145 × 205 mm): strona redakcyjna i „Jak rozwiązywać”,
zagadki łatwe 1–4, średnie 73–76, trudne 145–148. Okładka: scripts/okladki-z-pdf.py.
Wymaga pdftoppm.
    python3 scripts/make_piec_liter.py
"""
import subprocess
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PDF = ROOT.parent / 'word-search/books/Pojedyncze/Piec_Liter/Piec_Liter.pdf'
SLUG = 'piec-liter'
PAGES = (2, 3, 4, 5, 40, 41, 76, 77)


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
