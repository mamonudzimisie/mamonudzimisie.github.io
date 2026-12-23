#!/usr/bin/env python3
"""Podgląd stron pięciu poziomów „Znajdź słówko!” → public/samples/znajdz-slowko-poziom-*/1..8.webp.

Tytułowa, wstęp, plansze 1, 2, 47, 48 i dwie pierwsze strony rozwiązań.
Po zmianie wnętrz: python3 scripts/make_znajdz_slowko.py
Potem te same pliki do ../znajdz-slowko-strona/assets/img/samples/ (strona serii).
"""
import subprocess
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
BOOKS = ROOT.parent / 'word-search/books/Znajdz_Slowko'
LEVELS = {'latwy': '5_6', 'latwy-6-7': '6_7', 'sredni-7-9': '7_9', 'trudny-10': '10_PLUS', 'ekspert-13': '13_PLUS'}
PAGES = (1, 2, 3, 4, 49, 50, 103, 104)


def sample(job) -> None:
    level, folder, i, page = job
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run(['pdftoppm', '-r', '150', '-png', '-f', str(page), '-l', str(page), '-singlefile',
                        str(BOOKS / folder / f'{folder}.pdf'), f'{tmp}/p'], check=True)
        out = ROOT / f'public/samples/znajdz-slowko-poziom-{level}/{i}.webp'
        Image.open(f'{tmp}/p.png').convert('RGB').save(out, quality=80, method=6)


if __name__ == '__main__':
    jobs = [(lv, f, i, p) for lv, f in LEVELS.items() for i, p in enumerate(PAGES, 1)]
    with ThreadPoolExecutor(4) as pool:
        list(pool.map(sample, jobs))
    print(len(jobs), 'stron')
