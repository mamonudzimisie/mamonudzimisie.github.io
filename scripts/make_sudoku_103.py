#!/usr/bin/env python3
"""Sudoku 103 (wydanie prezentowe, DE i EN): podgląd stron i obrazki wpisu DE.

- public/samples/<slug>/1..8.webp: dedykacja, strona „Łatwy” z cytatem, plansze
  łatwe (2 strony), średnie, trudne i dwie strony rozwiązań,
- public/blog/sudoku-geschenkausgabe*.webp: grafiki A+ wydania DE.

Po zmianie wnętrza albo grafik A+: python3 scripts/make_sudoku_103.py
Potem scripts/make_blog_thumbs.py.
"""
import subprocess
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
BOOK = ROOT.parent / 'word-search/books/Sudoku/103-DuzyDruk-Prezent'
EDITIONS = {'sudoku-grossdruck-103': 'de', 'large-print-sudoku-103': 'en'}
PAGES = (1, 3, 4, 5, 30, 56, 82, 83)
BLOG = {'1-header': '', '2-widmung': '-widmung', '3-seite': '-seite', '5-zitate': '-zitate'}


def sample(job) -> None:
    slug, lang, i, page = job
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run(['pdftoppm', '-r', '150', '-png', '-f', str(page), '-l', str(page), '-singlefile',
                        str(BOOK / lang / f'103-DuzyDruk-Prezent_{lang}.pdf'), f'{tmp}/p'], check=True)
        Image.open(f'{tmp}/p.png').convert('RGB').save(
            ROOT / f'public/samples/{slug}/{i}.webp', quality=80, method=6)


def blog(item) -> None:
    source, suffix = item
    im = Image.open(BOOK / f'de/aplus/{source}.png').convert('RGB').resize((1600, 990), Image.LANCZOS)
    im.save(ROOT / f'public/blog/sudoku-geschenkausgabe{suffix}.webp', quality=88, method=6)


if __name__ == '__main__':
    with ThreadPoolExecutor(4) as pool:
        list(pool.map(sample, [(s, l, i, p) for s, l in EDITIONS.items() for i, p in enumerate(PAGES, 1)]))
        list(pool.map(blog, BLOG.items()))
