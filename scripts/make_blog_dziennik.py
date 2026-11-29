#!/usr/bin/env python3
"""Grafiki do wpisu o „Dzienniku na 5 lat” → public/blog/.

- dziennik-na-5-lat-miniatura.webp: hasło, strona 1 stycznia wypełniona
  „odręcznie” przez trzy lata i okładka,
- dziennik-na-5-lat-pytania.webp: dwie wypełnione strony, pytanie lekkie
  (śniadanie) i pytanie na dłużej (czego chcesz się nauczyć),
- dziennik-na-5-lat-strony.webp: „Moje pięć lat” i „Mój rok”, czyste.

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
DPI = 200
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
    6: [('27', 'Spokojniej. Mniej pośpiechu, więcej czasu dla siebie.'),
        ('28', 'Rok zmian: nowa praca i przeprowadzka. Trochę się boję!'),
        ('29', 'Jak ogródek: zasiać i cierpliwie czekać.')],
    14: [('27', 'Owsianka. Nowy rok, nowa ja!'),
         ('28', 'Owsianka… Postanowienie wciąż działa.'),
         ('29', 'Jajecznica na maśle. Owsianki mam serdecznie dość.')],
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


def questions():
    img = Image.new('RGBA', (W, H), BG)
    place(img, page_card(14, 720, PAGES[14]), W / 2 - 300, 410, angle=1.5)
    place(img, page_card(89, 720, PAGES[89]), W / 2 + 300, 410, angle=-1.5)
    caption(img, 860, 'Ta sama strona co roku · pytania lekkie i te na dłużej')
    return img


def year_pages():
    img = Image.new('RGBA', (W, H), BG)
    place(img, page_card(5, 720), W / 2 - 300, 410)
    place(img, page_card(372, 720), W / 2 + 300, 410)
    caption(img, 860, '„Moje pięć lat” na start · „Mój rok” na podsumowanie każdego roku')
    return img


def save(img, name):
    path = OUT / name
    img.convert('RGB').save(path, 'WEBP', quality=86, method=6)
    print(path.relative_to(ROOT))


if __name__ == '__main__':
    save(hero(), 'dziennik-na-5-lat-miniatura.webp')
    save(questions(), 'dziennik-na-5-lat-pytania.webp')
    save(year_pages(), 'dziennik-na-5-lat-strony.webp')
