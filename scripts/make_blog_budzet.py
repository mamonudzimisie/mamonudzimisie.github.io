#!/usr/bin/env python3
"""Grafiki do wpisu „Jak zacząć budżet domowy” → public/blog/budzet-domowy-*.webp.

Zbliżenia przykładowego miesiąca (str. 6–7 planera), miniatura i podgląd karty
z make_karta_52_tygodnie.py (najpierw uruchom tamten skrypt).
Uruchomienie: python3 scripts/make_blog_budzet.py
"""
import make_blog_dziennik as md
from make_blog_dziennik import ROOT, WS, closeup, page_card, place, render, save
from make_og import as_book, cover
from PIL import Image, ImageChops, ImageDraw, ImageFilter

PLANER = WS / 'books/Planery/Kluska_Budzet_Domowy/Kluska_Budzet_Domowy.pdf'
TLO = PLANER.parent / 'marketing/tlo-biurko.png'
KARTA = ROOT / 'public/materialy/wyzwanie-52-tygodni.pdf'
md.BG = '#DCE7D6'  # szałwia z okładki
md.PDF = PLANER


def hero():
    """Okładka na zdjęciu biurka (tło z ChatGPT, bez książki); światło z lewej u góry."""
    img = Image.open(TLO).convert('RGBA')
    k = 2  # liczone w podwójnym rozmiarze: ostrzejszy tytuł po obrocie
    book = as_book(cover('planer-budzetu-domowego', 850 * k))
    # ciepłe światło pokoju na okładce
    tint = Image.new('RGB', book.size, (255, 244, 226))
    lit = ImageChops.multiply(book.convert('RGB'), tint)
    lit.putalpha(book.getchannel('A'))
    pad = 120 * k
    size = (book.width + 2 * pad, book.height + 2 * pad)
    layer = Image.new('RGBA', size, (0, 0, 0, 0))
    for dx, dy, blur, alpha in ((22, 26, 24, 120), (7, 8, 6, 130)):
        sh = Image.new('RGBA', size, (50, 25, 8, 0))
        ImageDraw.Draw(sh).rectangle([pad + dx * k, pad + dy * k, pad + book.width + dx * k // 2,
                                      pad + book.height + dy * k // 2], fill=(50, 25, 8, alpha))
        layer = Image.alpha_composite(layer, sh.filter(ImageFilter.GaussianBlur(blur * k)))
    layer.alpha_composite(lit, (pad, pad))
    layer = layer.rotate(3, resample=Image.BICUBIC, expand=True)
    layer = layer.resize((layer.width // k, layer.height // k), Image.LANCZOS)
    cx, cy = 735, 512
    out = Image.new('RGBA', img.size, (0, 0, 0, 0))
    out.paste(layer, (round(cx - layer.width / 2), round(cy - layer.height / 2)))
    return Image.alpha_composite(img, out)


def karta():
    md.PDF = KARTA
    img = Image.new('RGBA', (1400, 900), md.BG)
    place(img, page_card(3, 760), 1010, 455, angle=4)
    place(img, page_card(2, 780), 720, 455, angle=1)
    place(img, page_card(1, 800), 410, 455, angle=-2)
    return img


if __name__ == '__main__':
    save(hero(), 'budzet-domowy-miniatura.webp')
    save(closeup(render(6), (24, 200, 468, 434)), 'budzet-domowy-oplaty-stale.webp')
    save(closeup(render(6), (24, 526, 468, 660)), 'budzet-domowy-rachunek.webp')
    save(closeup(render(7), (37, 40, 481, 474)), 'budzet-domowy-kategorie.webp')
    save(karta(), 'budzet-domowy-karta.webp')
