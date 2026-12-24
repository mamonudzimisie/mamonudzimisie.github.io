#!/usr/bin/env python3
"""Podgląd stron „Hiragana i katakana w 24 dni” → public/samples/hiragana-i-katakana-w-24-dni/1..8.webp.

Cztery rozkładówki z wnętrza (8,5 × 11 cala): plan i dzień 1, dzień 2 (pisanie, ćwiczenia,
wykreślanka, utrwalanie), „Czytasz Japonię” (pociąg, kawiarnia). Okładka: scripts/okladki-z-pdf.py.
Wymaga pdftoppm.
    python3 scripts/make_kana_24_dni.py
"""
import subprocess
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PDF = ROOT.parent / 'word-search/books/Nauka_Jezykow/Japonski/Kana_24_Dni/Kana_24_Dni.pdf'
SLUG = 'hiragana-i-katakana-w-24-dni'
PAGES = (4, 5, 8, 9, 10, 11, 132, 133)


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
