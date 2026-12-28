#!/usr/bin/env python3
"""Grafiki do wpisu o planowaniu z ADHD → public/blog/planer-adhd-*.webp.

Zbliżenia stron Planera ADHD wypełnionych „odręcznie” (dzień: str. 18, rozbijanie
zadania: str. 136, kiedy nic nie idzie: str. 11) i obrazek główny.
Współrzędne pisma w pikselach strony przy 100 dpi, przeliczane na punkty.
Uruchomienie: python3 scripts/make_blog_adhd.py
"""
from PIL import Image, ImageDraw

import make_blog_dziennik as md
from make_blog_dziennik import PEN, S, WS, closeup, f, place, render, save, write
from make_og import cover, paste_with_shadow

md.PDF = WS / 'books/Planery/Kluska_Planer_ADHD/Kluska_Planer_ADHD.pdf'
md.BG = '#E6DED0'  # przygaszony krem okładki
INK = '#2B2540'
P = 0.72  # piksel przy 100 dpi → punkt


def put(img, rows, size=11.5):
    for x, y, text in rows:
        write(img, x * P, y * P, text, size)


def ring(img, x, y, r, fill=False):
    box = [(x - r) * P * S, (y - r) * P * S, (x + r) * P * S, (y + r) * P * S]
    ImageDraw.Draw(img).ellipse(box, outline=PEN, width=round(1.4 * S), fill=PEN if fill else None)


def tick(img, x, y):
    k = P * S
    ImageDraw.Draw(img).line([((x - 6) * k, (y - 1) * k), ((x - 1) * k, (y + 6) * k), ((x + 9) * k, (y - 10) * k)],
                             fill=PEN, width=round(1.7 * S), joint='curve')


def day(top3=('skończyć raport', 'ugotować obiad na dwa dni', 'zrobić zakupy na cały tydzień')):
    img = render(18)
    ring(img, 111, 78, 21)
    put(img, [(515, 88, '12.01'), (92, 191, top3[0]), (92, 235, top3[1]), (92, 280, top3[2])], 13)
    tick(img, 61, 181)
    tick(img, 61, 225)
    plan = (('9:00', 'faktura', '10', '25'), ('10:00', 'raport', '60', '95'), ('13:00', 'obiad', '30', '40'),
            ('15:00', 'telefon: dentysta', '5', '4'), ('17:00', 'zakupy', '30', '50'))
    for i, (hour, task, guess, real) in enumerate(plan):
        y = 412 + i * 52.8
        put(img, [(50, y, hour), (111, y, task), (296, y, guess), (349, y, real)])
    for i, text in enumerate(('faktura wysłana!', 'wizyta umówiona na 20.', 'pranie nastawione',
                              'odpisane mamie', 'obiad przed 15:00', 'klucze na haczyku')):
        put(img, [(408, 412 + i * 35.2, text)])
    put(img, [(66, 718, 'prezent dla Zosi – klocki?'), (330, 712, 'gdzie jest gwarancja na pralkę'),
              (90, 762, 'oddać książki do biblioteki'), (352, 766, 'nauczyć się robić ramen'),
              (64, 808, 'rower do serwisu przed wiosną'), (370, 818, 'co to był za serial?'),
              (110, 856, 'zadzwonić do Ani'), (322, 866, 'bilety na pociąg – ferie')])
    return img


def split_task():
    img = render(136)
    put(img, [(182, 119, 'uporządkować papiery'), (182, 153, 'żeby nie szukać wszystkiego w panice'),
              (182, 187, 'niedziela')], 12.5)
    steps = (('wyjąć pudełko na stół', '1'), ('wyrzucić reklamy i puste koperty', '10'),
             ('odłożyć rachunki na osobną kupkę', '10'), ('to samo z umowami', '10'),
             ('włożyć obie kupki do teczek i podpisać', '5'), ('schować teczki, wynieść makulaturę', '5'))
    for i, (step, minutes) in enumerate(steps):
        y = 306 + i * 37.5
        put(img, [(98, y, step), (528, y, minutes)], 12.5)
    tick(img, 595, 299)
    tick(img, 595, 336)
    return img


def bad_day():
    img = render(11)
    for i, text in enumerate(('otworzyć okno', 'umyć zęby', 'wynieść kubki z pokoju', 'podlać kwiaty',
                              'napisać jednego SMS-a', 'włączyć ulubioną piosenkę')):
        put(img, [(102, 257 + i * 29.1, text)], 12.5)
    return img


def card(img, height):
    img = img.resize((round(img.width * height / img.height), height), Image.LANCZOS)
    page = Image.new('RGBA', (img.width + 120, img.height + 120), (0, 0, 0, 0))
    paste_with_shadow(page, img, (page.width / 2, page.height / 2), angle=0)
    return page


def hero():
    img = Image.new('RGBA', (1600, 900), md.BG)
    d = ImageDraw.Draw(img)
    for i, line in enumerate(('Planer,', 'który nie ląduje', 'w szufladzie')):
        d.text((80, 330 + i * 100), line, font=f('DMSerifDisplay-Regular.ttf', 84), fill=INK, anchor='ls')
    d.text((84, 620), 'Planowanie, gdy głowa jest pełna myśli', font=f('Montserrat-SemiBold.ttf', 27),
           fill=INK, anchor='ls')
    place(img, card(day(), 780), 1020, 450, angle=2)
    paste_with_shadow(img, cover('planer-adhd', 500), (1385, 560), angle=-4)
    return img


if __name__ == '__main__':
    page = day()
    save(hero(), 'planer-adhd-miniatura.webp')
    save(closeup(page, (26, 30, 464, 246)), 'planer-adhd-trzy-rzeczy.webp')
    save(closeup(page, (26, 252, 464, 462)), 'planer-adhd-plan-dnia.webp')
    save(closeup(page, (26, 466, 464, 652)), 'planer-adhd-zrzut-mysli.webp')
    save(closeup(split_task(), (26, 34, 464, 364)), 'planer-adhd-rozbijam-zadanie.webp')
    save(closeup(bad_day(), (48, 36, 486, 300)), 'planer-adhd-kiedy-nic-nie-idzie.webp')
