#!/usr/bin/env python3
"""Przody okładek z aktualnych okladka.pdf z repo word-search → public/covers/<slug>.webp.

Miękka oprawa: przód = prawy dolny prostokąt formatu przycięcia, bez spadu.
Twarda (tom 103): przód = tektura przodu bez zawinięcia i bez zawiasu
(wymiary z okladka.yaml, sekcja `twarda`), przycięta do 3:4.

    python3 scripts/okladki-z-pdf.py [slug ...]      # bez argumentów: wszystkie

Potem: scripts/cover-cards.py, scripts/cover-thumbs.py, scripts/cover-tints.py, scripts/make_og.py.
Wymaga pdftoppm.
"""
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
BOOKS = ROOT.parent / 'word-search/books'
OUT = ROOT / 'public/covers'
DPI = 300
WIDTH = 850
BLEED = 0.125
LETTER = (8.5, 11.0)
MINI = (145 / 25.4, 205 / 25.4)
SIX_NINE = (6.0, 9.0)

# slug → (folder książki, format przycięcia w calach albo 'twarda')
COVERS = {
    'znajdz-slowko-poziom-latwy': ('Znajdz_Slowko/5_6', LETTER),
    'znajdz-slowko-poziom-latwy-6-7': ('Znajdz_Slowko/6_7', LETTER),
    'znajdz-slowko-poziom-sredni-7-9': ('Znajdz_Slowko/7_9', LETTER),
    'znajdz-slowko-poziom-trudny-10': ('Znajdz_Slowko/10_PLUS', LETTER),
    'znajdz-slowko-poziom-ekspert-13': ('Znajdz_Slowko/13_PLUS', LETTER),
    'znajdz-slowko-swieta': ('Wykreslanki_Tematyczne/Boze_Narodzenie', LETTER),
    'moje-pierwsze-sudoku': ('Klub_Madrych_Kapibar/PL/MojePierwszeSudoku/Poziom1/pl', MINI),
    'sudoku-mini-600': ('Sudoku/600-Mini-Latwy/pl', MINI),
    'sudoku-300-zagadek-200': ('Sudoku/200-Klasyczny-LatwyTrudny/pl', LETTER),
    'sudoku-300-puzzles-200': ('Sudoku/200-Klasyczny-LatwyTrudny/en', LETTER),
    'znajdz-zakresl-zapamietaj-angielski-czasowniki': ('Nauka_Jezykow/Angielski/Angielski_Czasowniki', LETTER),
    'hiszpanski-w-wykreslankach-a1-a2': ('Nauka_Jezykow/Hiszpanski/Hiszpanski_Wykreslanki', MINI),
    'hiszpanski-w-wykreslankach-tom-2-a2-b1': ('Nauka_Jezykow/Hiszpanski/Hiszpanski_Wykreslanki_A2_B1', MINI),
    'hiragana-i-katakana-w-24-dni': ('Nauka_Jezykow/Japonski/Kana_24_Dni', LETTER),
    'nonogramy-zakodowane-obrazki-1': ('Nonogramy/1-Latwe/pl', MINI),
    'wielki-polow': ('Wykreslanki_Tematyczne/Wedkarz', MINI),
    'cala-babcia': ('Wykreslanki_Tematyczne/Babcia', MINI),
    'tak-bylo-w-prl-u': ('Wykreslanki_Tematyczne/Wykreslanki_PRL', MINI),
    'piec-liter': ('Pojedyncze/Piec_Liter', MINI),
    'tory-kolejowe': ('Pojedyncze/Tory/pl', SIX_NINE),
    'sudoku-grossdruck-103': ('Sudoku/103-DuzyDruk-Prezent/de', 'twarda'),
    'large-print-sudoku-103': ('Sudoku/103-DuzyDruk-Prezent/en', 'twarda'),
    # Planery bez okladka.yaml: panel przodu (format + 0,197" × 0,236"),
    # grzbiet wynika z szerokości PDF-a.
    'nasze-100-marzen': ('Planery/Nasze_100_Marzen', ('twarda', 6.197, 9.236)),
    'dziennik-na-5-lat': ('Planery/Kluska_Dziennik_5_Lat', ('twarda', 6.197, 9.236)),
    # Na marginesie: rama przodu stoi 3 mm od zawiasu, a 11 mm od reszty krawędzi;
    # wycięcie sięga 8 mm w zawias, żeby rama była na środku (4. liczba, cale).
    'na-marginesie': ('Planery/Na_Marginesie', ('twarda', 6.197, 9.236, 8 / 25.4)),
    # 7 × 10", grzbiet 0,5"
    'planer-budzetu-domowego': ('Planery/Kluska_Budzet_Domowy', ('twarda', 7.197, 10.236)),
    'planer-adhd': ('Planery/Kluska_Planer_ADHD', ('twarda', 7.197, 10.236)),
    'planer-nauki': ('Planery/Kluska_Planer_Nauki', ('twarda', 7.197, 10.236)),
    'suetterlin-lesen-und-schreiben-lernen': ('Kaligrafia/Suetterlin', LETTER),
    'kaligrafia': ('Pojedyncze/Kaligrafia', LETTER),
    'meine-ersten-wortsuchratsel-stufe-1': ('Meine_Ersten_Wortsuchraetsel/Stufe1', LETTER),
    'meine-ersten-wortsuchratsel-stufe-2': ('Meine_Ersten_Wortsuchraetsel/Stufe2', LETTER),
}

# Twarde okładki: skrypty okładek środkują przód nie na tekturze bez zawiasu,
# tylko bliżej grzbietu - wycięcie przesuwa się o tyle w lewo (cale), żeby
# napisy stały na środku (Kate 2026-12-09: „krzywo wycięte”).
# 103 (okladka_prezent_neun_kdp.py): blok 3×3 prawie na środku tektury bez zawiasu → 0,06".
# Planery (okladka_100_marzen.py, okladka_kluska_5lat.py): prawy margines o 0,2"
# większy → 0,1".
SHIFT = {
    'sudoku-grossdruck-103': 0.06,
    'large-print-sudoku-103': 0.06,
    'nasze-100-marzen': 0.1,
    'dziennik-na-5-lat': 0.1,
    'planer-budzetu-domowego': 0.12,
    'planer-adhd': 0.12,
    'planer-nauki': 0.12,
}


def render(pdf: Path) -> Image.Image:
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run(['pdftoppm', '-r', str(DPI), '-png', '-f', '1', '-l', '1',
                        '-singlefile', str(pdf), f'{tmp}/p'], check=True)
        return Image.open(f'{tmp}/p.png').convert('RGB')


def hard_box(folder: Path, im: Image.Image, panel: tuple[float, ...] | None = None,
             shift: float = 0.0) -> tuple[int, int, int, int]:
    into_hinge = panel[2] if panel and len(panel) > 2 else 0.0
    panel = panel[:2] if panel else None
    if panel:
        wrap, w, h = 0.591, im.width / DPI, im.height / DPI
        t = {'calosc': [w, h], 'przod': list(panel), 'zawiniecie': wrap, 'zawias': 0.394,
             'grzbiet': w - 2 * wrap - 2 * panel[0]}
    else:
        import yaml  # tylko dla twardej oprawy
        t = yaml.safe_load((folder / 'okladka.yaml').read_text())['twarda']
    px = im.width / t['calosc'][0]
    front_x0 = t['zawiniecie'] + t['przod'][0] + t['grzbiet']
    x0 = front_x0 + t['zawias'] - into_hinge - shift
    x1 = front_x0 + t['przod'][0] - shift
    # Ramka okładki na stronie ma proporcje 3:4, a przód bez zawiasu jest
    # wyższy - przycinamy po równo z góry i z dołu (jak okładki 103 z 21.11).
    # Planery 6 × 9" są dużo smuklejsze: cały przód, a strona książki dostaje
    # ramkę w jego proporcjach (Book.coverAspect).
    h = t['przod'][1] if panel else (x1 - x0) * 4 / 3
    y0 = t['zawiniecie'] + (t['przod'][1] - h) / 2
    return (round(x0 * px), round(y0 * px), round(x1 * px), round((y0 + h) * px))


def main(slugs: list[str]) -> None:
    for slug in slugs or COVERS:
        rel, trim = COVERS[slug]
        folder = BOOKS / rel
        im = render(folder / 'okladka.pdf')
        if trim == 'twarda':
            box = hard_box(folder, im, shift=SHIFT.get(slug, 0.0))
        elif isinstance(trim, tuple) and trim[0] == 'twarda':
            box = hard_box(folder, im, trim[1:], SHIFT.get(slug, 0.0))
        else:
            px = im.height / (trim[1] + 2 * BLEED)
            right = im.width - round(BLEED * px)
            top = round(BLEED * px)
            # 2 px od grzbietu: przód zaczyna się równo na jego krawędzi i przy
            # zaokrągleniu łapał 1 px ciemnego grzbietu (Cała babcia, 2026-12-06).
            box = (right - round(trim[0] * px) + 2, top, right, top + round(trim[1] * px))
        front = im.crop(box)
        h = round(WIDTH * front.height / front.width)
        front.resize((WIDTH, h), Image.LANCZOS).save(OUT / f'{slug}.webp', 'WEBP', quality=88, method=6)
        print(slug, (WIDTH, h))


if __name__ == '__main__':
    main(sys.argv[1:])
