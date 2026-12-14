#!/usr/bin/env python3
"""Podgląd stron „Tak było w PRL-u!” → public/samples/tak-bylo-w-prl-u/1..8.webp.

Strony z wnętrza (145 × 205 mm): tytuł, wstęp, plansza, ciekawostka,
plansza, ciekawostka, rozwiązania, dyplom. Okładka: scripts/okladki-z-pdf.py.
Wymaga pdftoppm.
    python3 scripts/make_prl.py
"""
import subprocess
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PDF = ROOT.parent / 'word-search/books/Wykreslanki_Tematyczne/Wykreslanki_PRL/Wykreslanki_PRL.pdf'
SLUG = 'tak-bylo-w-prl-u'
PAGES = (1, 3, 5, 6, 7, 8, 100, 107)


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
