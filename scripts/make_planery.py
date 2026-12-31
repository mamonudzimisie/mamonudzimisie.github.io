#!/usr/bin/env python3
"""Podgląd stron planerów → public/samples/<slug>/1..8.webp.

Nasze 100 marzeń: tytuł, wstęp, rozkładówka pomysłów, lista 1–100, dwie
strony marzeń. Dziennik na 5 lat: tytuł, wstęp, „Moje pięć lat”, 1 i 2
stycznia, 28–29 listopada, podsumowanie roku. Okładki: scripts/okladki-z-pdf.py.
Wymaga pdftoppm.
    python3 scripts/make_planery.py [slug ...]      # bez argumentów: wszystkie
"""
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
BOOKS = ROOT.parent / 'word-search/books/Planery'
SAMPLES = {
    'nasze-100-marzen': (BOOKS / 'Nasze_100_Marzen/Nasze_100_Marzen.pdf', (1, 5, 6, 7, 8, 9, 10, 11)),
    'dziennik-na-5-lat': (BOOKS / 'Kluska_Dziennik_5_Lat/Kluska_Dziennik_5_Lat.pdf', (1, 4, 5, 6, 7, 338, 339, 372)),
    'na-marginesie': (BOOKS / 'Na_Marginesie/Na_Marginesie.pdf', (1, 4, 6, 7, 8, 10, 40, 41)),
    # tytuł, spis treści, przykład wypełnionego miesiąca, poduszka i skarbonki, ostatni tydzień i podsumowanie
    'planer-budzetu-domowego': (BOOKS / 'Kluska_Budzet_Domowy/Kluska_Budzet_Domowy.pdf', (1, 5, 6, 7, 12, 13, 32, 33)),
    # tytuł, jak wygląda dzień, menu dopaminowe i „kiedy nic nie idzie”, plan i mapa tygodnia, dzień i przegląd
    'planer-adhd': (BOOKS / 'Kluska_Planer_ADHD/Kluska_Planer_ADHD.pdf', (1, 5, 10, 11, 16, 17, 24, 25)),
    # tytuł, spis treści, przykładowy tydzień, miesiąc i cele, dwie karty „przed sprawdzianem”
    'planer-nauki': (BOOKS / 'Kluska_Planer_Nauki/Kluska_Planer_Nauki.pdf', (1, 5, 6, 7, 16, 17, 108, 109)),
    'kaligrafia': (BOOKS.parent / 'Pojedyncze/Kaligrafia/Kaligrafia.pdf', (1, 3, 6, 9, 25, 40, 58, 78)),
}


def main(slugs: list[str]) -> None:
    for slug in slugs or SAMPLES:
        pdf, pages = SAMPLES[slug]
        out = ROOT / 'public/samples' / slug
        out.mkdir(parents=True, exist_ok=True)
        for i, page in enumerate(pages, start=1):
            with tempfile.TemporaryDirectory() as tmp:
                subprocess.run(['pdftoppm', '-r', '220', '-png', '-f', str(page), '-l', str(page),
                                '-singlefile', str(pdf), f'{tmp}/p'], check=True)
                Image.open(f'{tmp}/p.png').convert('RGB').save(out / f'{i}.webp', quality=80)
        print(slug, len(pages), 'stron')


if __name__ == '__main__':
    main(sys.argv[1:])
