#!/usr/bin/env python3
"""Podgląd stron „Hiszpański w wykreślankach” tom 2 (A2–B1) → public/samples/hiszpanski-w-wykreslankach-tom-2-a2-b1/1..7.webp.

Strony z wnętrza (145 × 205 mm): tytuł, wstęp, plansze 1, 3, 47 i 48,
rozwiązania. Okładka: scripts/okladki-z-pdf.py.
Wymaga pdftoppm.
    python3 scripts/make_hiszpanski_tom2.py
"""
import subprocess
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PDF = ROOT.parent / 'word-search/books/Nauka_Jezykow/Hiszpanski/Hiszpanski_Wykreslanki_A2_B1/Hiszpanski_Wykreslanki_A2_B1.pdf'
SLUG = 'hiszpanski-w-wykreslankach-tom-2-a2-b1'
PAGES = (1, 3, 4, 6, 50, 51, 92)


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
