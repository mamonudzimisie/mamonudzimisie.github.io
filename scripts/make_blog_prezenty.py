"""Miniatura wpisu „Łamigłówki na prezent na Mikołajki i pod choinkę”.

- lamiglowki-na-prezent-miniatura.webp — 3:2 na listę wpisów i do udostępniania
  (`image:` w nagłówku posta): wachlarz pięciu okładek z różnych części wpisu
  (dziecko, babcia, fan sudoku, pasjonat, zapisywanie). Bez niej wpis brał
  okładkę „Znajdź słówko! Poziom łatwy”, tę samą co „Dziecko nie lubi czytać”.

Uruchomienie: python3 scripts/make_blog_prezenty.py
"""

from pathlib import Path

from PIL import Image

from make_og import cover, paste_with_shadow

PAPER_SOFT = '#F6F2EC'  # tło kafelków listy wpisów (bg-paper-soft)
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public/blog'

# (okładka, środek x, środek y, kąt) — od tyłu do przodu
FAN = [
    ('dziennik-na-5-lat', 1205, 520, -9),
    ('sudoku-duzym-drukiem-100', 295, 520, 9),
    ('wielki-polow', 985, 505, -4),
    ('killer-sudoku-400', 515, 505, 4),
    ('znajdz-slowko-swieta', 750, 495, 0),
]
HEIGHT = 600


def main() -> None:
    W, H = 1500, 1000
    canvas = Image.new('RGBA', (W, H), PAPER_SOFT)
    for slug, x, y, angle in FAN:
        paste_with_shadow(canvas, cover(slug, HEIGHT), (x, y), angle=angle)
    path = OUT / 'lamiglowki-na-prezent-miniatura.webp'
    canvas.convert('RGB').save(path, quality=85)
    print(path, canvas.size)


if __name__ == '__main__':
    main()
