#!/usr/bin/env python3
"""Grafiki do wpisu „Jak zacząć budżet domowy” → public/blog/budzet-domowy-*.webp.

Zbliżenia przykładowego miesiąca (str. 6–7 planera), miniatura i podgląd karty
z make_karta_52_tygodnie.py (najpierw uruchom tamten skrypt).
Uruchomienie: python3 scripts/make_blog_budzet.py
"""
import make_blog_dziennik as md
from make_blog_dziennik import H, ROOT, W, WS, closeup, f, page_card, place, render, save
from make_og import cover, paste_with_shadow
from PIL import Image, ImageDraw

PLANER = WS / 'books/Planery/Kluska_Budzet_Domowy/Kluska_Budzet_Domowy.pdf'
KARTA = ROOT / 'public/materialy/wyzwanie-52-tygodni.pdf'
INK, BRICK = '#26382F', '#7E3B26'
md.BG = '#DCE7D6'  # szałwia z okładki
md.PDF = PLANER


def hero():
    img = Image.new('RGBA', (W, H), '#F4CDB9')  # brzoskwinia: na szałwii okładka się zlewała
    d = ImageDraw.Draw(img)
    serif = f('DMSerifDisplay-Regular.ttf', 84)
    for y, line in ((260, 'Budżet domowy'), (365, 'w 5 krokach')):
        d.text((70, y), line, font=serif, fill=INK, anchor='ls')
    d.text((74, 470), 'Długopis i kilka minut dziennie.', font=f('Nunito-Bold.ttf', 40), fill=BRICK, anchor='ls')
    d.text((74, 590), '+ darmowa karta do druku', font=f('Nunito-ExtraBold.ttf', 34), fill=INK, anchor='ls')
    place(img, page_card(7, 760), 1010, 440, angle=2)
    paste_with_shadow(img, cover('planer-budzetu-domowego', 540), (1375, 550), angle=-4)
    return img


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
