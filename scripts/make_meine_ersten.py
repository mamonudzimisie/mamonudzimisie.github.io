#!/usr/bin/env python3
"""Podgląd stron „Meine ersten Wortsuchrätsel” Stufe 1 i 2 → public/samples/meine-ersten-wortsuchratsel-stufe-N/1..8.webp.

Strona tytułowa, „Hallo, ich bin Lotte!”, pierwsza plansza + kolorowanka, dwie plansze ze środka,
rozwiązania, dyplom. Okładki: scripts/okladki-z-pdf.py. Wymaga pdftoppm.
    python3 scripts/make_meine_ersten.py
"""
import subprocess
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
BOOKS = ROOT.parent / 'word-search/books/Meine_Ersten_Wortsuchraetsel'
PAGES = (1, 5, 10, 11, 50, 51, 92, 107)
DPI = 150  # letter → 1275 × 1650 px, jak dotychczasowe próbki


def main() -> None:
    for stufe in (1, 2):
        pdf = BOOKS / f'Stufe{stufe}/Stufe{stufe}.pdf'
        out = ROOT / f'public/samples/meine-ersten-wortsuchratsel-stufe-{stufe}'
        out.mkdir(parents=True, exist_ok=True)
        for i, page in enumerate(PAGES, start=1):
            with tempfile.TemporaryDirectory() as tmp:
                subprocess.run(['pdftoppm', '-r', str(DPI), '-png', '-f', str(page), '-l', str(page),
                                '-singlefile', str(pdf), f'{tmp}/p'], check=True)
                Image.open(f'{tmp}/p.png').convert('RGB').save(out / f'{i}.webp', quality=80)
        print(f'Stufe {stufe}: {len(PAGES)} stron')


if __name__ == '__main__':
    main()
