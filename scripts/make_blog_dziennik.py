#!/usr/bin/env python3
"""Grafiki do wpisu o „Dzienniku na 5 lat” → public/blog/.

- dziennik-na-5-lat-miniatura.webp: hasło, strona 1 stycznia wypełniona
  „odręcznie” przez trzy lata i okładka,
  (obrazek na liście wpisów i do udostępniania),
- zbliżenia do treści wpisu, każde z górnej części jednej wypełnionej strony
  (kolumna wpisu ma ~670 px, cała strona byłaby tam nieczytelna — Kate 29.11):
  -1-stycznia, -przy-stole, -nauka (strony dni), -moje-piec-lat, -moj-rok.

Strony są renderowane z PDF-u książki (pdftoppm), a pismo odręczne nakłada
się w miejscach linii odczytanych z PDF-u (współrzędne w punktach).

Uruchomienie: python3 scripts/make_blog_dziennik.py
"""

import subprocess
import tempfile
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

from make_og import cover, paste_with_shadow

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public/blog'
WS = ROOT.parent / 'word-search'
PDF = WS / 'books/Planery/Kluska_Dziennik_5_Lat/Kluska_Dziennik_5_Lat.pdf'
FONTS = WS / 'src/kdp/fonts'

W, H = 1600, 900
DPI = 300
S = DPI / 72  # piksele na punkt

BG = '#E9E5F1'   # lawenda z okładki
INK = '#2B2540'
PLUM = '#8A4A7A'
PEN = '#2B3A7A'  # niebieski długopis

# Geometria strony dnia (pt, z pdftotext -bbox i linii w renderze):
# pierwszy blok „20__” ma linię bazową 138, linie co 15.9, bloki co 95.06.
# Poziomo strony parzyste i nieparzyste różnią się marginesem od grzbietu,
# więc zasięg linii odczytuje się z każdej strony osobno (line_extent).
FIRST_LINE, LINE_STEP, BLOCK_STEP = 138.4, 15.9, 95.06

PAGES = {
    # strona PDF → odpowiedzi w kolejnych blokach (rok, tekst)
    6: [('27', 'Więcej spokoju i czasu dla siebie. Obawiam się remontu.'),
        ('28', 'Nowej pracy i przeprowadzki. Jednego i drugiego trochę się boję!'),
        ('29', 'Że w końcu zakwitnie mi ogródek. Obawiam się tylko ślimaków.')],
    14: [('27', 'Pomidorową u mamy. Planowałyśmy wspólne ferie.'),
         ('28', 'Pierogi z Olą, na szybko. Cały obiad o jej nowej pracy.'),
         ('29', 'Rosół, cała rodzina przy stole. Głównie o tym, kto dziś zmywa.')],
    89: [('27', 'Pływać kraulem. Na razie umiem tylko żabką.'),
         ('28', 'Hiszpańskiego, bo w końcu jedziemy do Walencji!'),
         ('29', 'Odpoczywać bez wyrzutów sumienia. Najtrudniejsze ze wszystkich.')],
}


def f(name, size):
    return ImageFont.truetype(str(FONTS / name), size)


def render(page):
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run(['pdftoppm', '-f', str(page), '-l', str(page), '-r', str(DPI), '-png',
                        '-singlefile', str(PDF), f'{tmp}/p'], check=True)
        return Image.open(f'{tmp}/p.png').convert('RGBA')


def line_extent(img):
    """(lewy, prawy) koniec drugiej linii pierwszego bloku, w punktach."""
    y = round((FIRST_LINE + LINE_STEP) * S)
    g = img.convert('L')
    xs = [x for x in range(g.width) if min(g.getpixel((x, y + dy)) for dy in (-2, -1, 0, 1, 2)) < 225]
    return xs[0] / S, xs[-1] / S


def handwrite(img, answers):
    left, right = line_extent(img)
    year_x, text_x = left + 13, left + 30
    d = ImageDraw.Draw(img)
    pen = f('Kalam-Bold.ttf', round(12.5 * S))
    for i, (year, text) in enumerate(answers):
        base = FIRST_LINE + i * BLOCK_STEP
        lift = 2.2  # pismo siedzi tuż nad linią
        d.text((year_x * S, (base - lift) * S), year, font=pen, fill=PEN, anchor='ls')
        x0, line = text_x, 0
        words = text.split()
        while words:
            cur = words.pop(0)
            while words and d.textlength(cur + ' ' + words[0], font=pen) <= (right - 4 - x0) * S:
                cur += ' ' + words.pop(0)
            # lekki „chwiej” ręki: każda kolejna linia minimalnie przesunięta
            d.text(((x0 + 1.5 * line) * S, (base + line * LINE_STEP - lift) * S), cur,
                   font=pen, fill=PEN, anchor='ls')
            x0, line = left + 4, line + 1
    return img


def page_card(page, height, answers=None):
    img = render(page)
    if answers:
        img = handwrite(img, answers)
    img = img.resize((round(img.width * height / img.height), height), Image.LANCZOS)
    pad = 60
    layer = Image.new('RGBA', (img.width + 2 * pad, img.height + 2 * pad), (0, 0, 0, 0))
    sh = Image.new('RGBA', layer.size, (0, 0, 0, 0))
    ImageDraw.Draw(sh).rectangle([pad + 6, pad + 16, pad + img.width - 6, pad + img.height + 6],
                                 fill=(43, 37, 64, 70))
    layer = Image.alpha_composite(layer, sh.filter(ImageFilter.GaussianBlur(18)))
    layer.alpha_composite(img, (pad, pad))
    return layer


def place(canvas, layer, cx, cy, angle=0):
    if angle:
        layer = layer.rotate(angle, resample=Image.BICUBIC, expand=True)
    canvas.alpha_composite(layer, (round(cx - layer.width / 2), round(cy - layer.height / 2)))


def caption(canvas, y, text):
    ImageDraw.Draw(canvas).text((W / 2, y), text, font=f('Montserrat-SemiBold.ttf', 30),
                                fill=INK, anchor='ms')


def hero():
    img = Image.new('RGBA', (W, H), BG)
    d = ImageDraw.Draw(img)
    d.text((70, 250), 'Jedno pytanie', font=f('DMSerifDisplay-Regular.ttf', 92), fill=INK, anchor='ls')
    d.text((70, 350), 'dziennie.', font=f('DMSerifDisplay-Regular.ttf', 92), fill=INK, anchor='ls')
    d.text((74, 480), 'Pięć lat wspomnień.', font=f('Parisienne-Regular.ttf', 84), fill=PLUM, anchor='ls')
    d.text((76, 600), '366 PYTAŃ · TWARDA OPRAWA · BEZ DAT',
           font=f('Montserrat-SemiBold.ttf', 26), fill=PLUM, anchor='ls')
    place(img, page_card(6, 760, PAGES[6]), 990, 455, angle=2)
    paste_with_shadow(img, cover('dziennik-na-5-lat', 520), (1375, 560), angle=-4)
    return img


# Pola stron „Moje pięć lat” (str. 5) i „Mój rok” (str. 372): (x, linia bazowa) w pt,
# odczytane z pdftotext -bbox i z linii w renderze.
CARD_STEP = 101.06
MOJE = [
    ('27', {'wiek': '34', 'gdzie': 'Gdańsk', 'czym': 'księgowa w biurze rachunkowym',
            'cieszy': 'poranne bieganie z psem', 'ucze': 'piec chleb na zakwasie',
            'cel': 'przebiec 10 km'}),
    ('28', {'wiek': '35', 'gdzie': 'Sopot', 'czym': 'własne biuro rachunkowe!',
            'cieszy': 'balkon z pomidorami', 'ucze': 'hiszpańskiego',
            'cel': 'Walencja w maju'}),
]
MOJE_POLA = {'wiek': (128, 124.5), 'gdzie': (260, 124.5), 'czym': (209, 138.5), 'cieszy': (209, 152),
             'ucze': (209, 166), 'cel': (209, 180)}
MOJ_ROK = {
    'rok': (118, 57, '27'),
    'linie': [(105.5, 'Wakacje w Chorwacji z siostrą.'),
              (122.5, 'Przebiegłam pierwsze 10 km!'),
              (139.5, 'Chleb na zakwasie, który w końcu wyrósł.'),
              (238.5, 'Choroba taty w lutym. Na szczęście już dobrze.'),
              (255.5, 'Za dużo nadgodzin jesienią.')],
}


def write(img, x, base, text, size):
    pen = f('Kalam-Bold.ttf', round(size * S))
    ImageDraw.Draw(img).text((x * S, (base - 1.6) * S), text, font=pen, fill=PEN, anchor='ls')


def moje_piec_lat():
    img = render(5)
    for i, (year, pola) in enumerate(MOJE):
        dy = i * CARD_STEP
        write(img, 107, 112 + dy, year, 11)
        for key, text in pola.items():
            x, base = MOJE_POLA[key]
            write(img, x, base + dy, text, 10.5)
    return img


def moj_rok():
    img = render(372)
    x, base, year = MOJ_ROK['rok']
    write(img, x, base, year, 12)
    for base, text in MOJ_ROK['linie']:
        write(img, 40, base, text, 12.5)
    return img


def closeup(img, box, width=1300):
    """Wycinek strony (x0, y0, x1, y1 w pt) na lawendowym tle, z cieniem."""
    x0, y0, x1, y1 = box
    crop = img.crop((round(x0 * S), round(y0 * S), round(x1 * S), round(y1 * S)))
    crop = crop.resize((width, round(crop.height * width / crop.width)), Image.LANCZOS)
    pad = 44
    canvas = Image.new('RGBA', (crop.width + 2 * pad, crop.height + 2 * pad), BG)
    sh = Image.new('RGBA', canvas.size, (0, 0, 0, 0))
    ImageDraw.Draw(sh).rectangle([pad + 4, pad + 10, pad + crop.width - 4, pad + crop.height + 4],
                                 fill=(43, 37, 64, 60))
    canvas = Image.alpha_composite(canvas, sh.filter(ImageFilter.GaussianBlur(14)))
    canvas.alpha_composite(crop, (pad, pad))
    return canvas


def day_closeup(page):
    img = handwrite(render(page), PAGES[page])
    left, right = line_extent(img)
    # data, pytanie i trzy wypełnione bloki
    return closeup(img, (left - 14, 30, right + 14, FIRST_LINE + 2 * BLOCK_STEP + 4 * LINE_STEP + 10))


def save(img, name):
    path = OUT / name
    img.convert('RGB').save(path, 'WEBP', quality=86, method=6)
    print(path.relative_to(ROOT))


if __name__ == '__main__':
    save(hero(), 'dziennik-na-5-lat-miniatura.webp')
    save(day_closeup(6), 'dziennik-na-5-lat-1-stycznia.webp')
    save(day_closeup(14), 'dziennik-na-5-lat-przy-stole.webp')
    save(day_closeup(89), 'dziennik-na-5-lat-nauka.webp')
    save(closeup(moje_piec_lat(), (72, 30, 410, 296)), 'dziennik-na-5-lat-moje-piec-lat.webp')
    save(closeup(moj_rok(), (22, 30, 360, 300)), 'dziennik-na-5-lat-moj-rok.webp')
