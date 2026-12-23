#!/usr/bin/env python3
"""Darmowa karta „Wyzwanie 52 tygodni” (A4, 3 strony) → public/materialy/wyzwanie-52-tygodni.pdf.

Strony: stawka 1 zł, stawka 2 zł, własna stawka (puste monety z numerem tygodnia).
Uruchomienie (potrzebny ReportLab): ../word-search/.venv/bin/python scripts/make_karta_52_tygodnie.py
"""
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT.parent / 'word-search/src/kdp/fonts'
OUT = ROOT / 'public/materialy/wyzwanie-52-tygodni.pdf'
W, H = A4
INK, BRICK, LINE, GREEN = map(HexColor, ('#26382F', '#8F4A33', '#7F957F', '#DCE7D6'))
COLS, WEEKS = 6, 52
M = 48  # margines

for name, file in (('R', 'Nunito-Regular'), ('B', 'Nunito-ExtraBold')):
    pdfmetrics.registerFont(TTFont(name, str(FONTS / f'{file}.ttf')))


def page(c, stake):
    c.setFillColor(INK)
    c.setFont('B', 30)
    c.drawCentredString(W / 2, H - 72, 'Wyzwanie 52 tygodni')
    c.setFont('R', 12)
    if stake:
        total = stake * WEEKS * (WEEKS + 1) // 2
        lines = [f'Co tydzień odłóż jedną z kwot i zamaluj monetę. Kolejność dowolna.',
                 f'Po 52 tygodniach masz {total} zł.']
    else:
        lines = ['Wpisz w monety własne kwoty. Co tydzień odłóż jedną z nich i zamaluj monetę.',
                 'Możesz też wybrać stawkę: stawka × numer monety, a przez rok uzbiera się stawka × 1378.']
    for i, line in enumerate(lines):
        c.drawCentredString(W / 2, H - 96 - 17 * i, line)
    y = H - 146
    c.setFont('B', 12)
    c.setStrokeColor(LINE)
    c.setLineWidth(0.8)
    c.drawString(M, y, 'zbieram na')
    c.line(M + 72, y - 2, W / 2 + 40, y - 2)
    c.drawString(W / 2 + 56, y, 'zaczynam')
    c.line(W / 2 + 118, y - 2, W - M, y - 2)

    # 52 monety: 8 rzędów po 6 i ostatni z 4, wyśrodkowany
    r, dx, dy, top = 28, (W - 2 * M) / COLS, 64, H - 192
    for n in range(1, WEEKS + 1):
        row, col = divmod(n - 1, COLS)
        in_row = min(COLS, WEEKS - row * COLS)
        x = W / 2 + (col - (in_row - 1) / 2) * dx
        cy = top - row * dy
        c.setLineWidth(1.4)
        c.setStrokeColor(INK)
        c.circle(x, cy, r)
        c.setLineWidth(0.6)
        c.setStrokeColor(LINE)
        c.circle(x, cy, r - 4)
        c.setFillColor(INK)
        if stake:
            c.setFont('B', 17)
            c.drawCentredString(x, cy - 3, str(n * stake))
            c.setFont('R', 9)
            c.drawCentredString(x, cy - 14, 'zł')
        else:
            c.setFont('R', 9)
            c.drawCentredString(x, cy + 11, str(n))
            c.line(x - 15, cy - 7, x + 15, cy - 7)

    c.setFont('B', 12)
    c.setFillColor(INK)
    c.drawString(M, 62, 'odłożone razem')
    c.line(M + 98, 60, M + 250, 60)
    c.setFont('R', 9)
    c.setFillColor(BRICK)
    c.drawCentredString(W / 2, 36, 'Karta do „Planera budżetu domowego” Antoniny Pietrzyk · zalkabooks.com')
    c.linkURL('https://zalkabooks.com/pl/books/planer-budzetu-domowego', (M, 30, W - M, 48))
    c.showPage()


c = Canvas(str(OUT), pagesize=A4, invariant=1)
c.setTitle('Wyzwanie 52 tygodni – karta do druku')
c.setAuthor('Zalka Books')
for s in (1, 2, None):
    page(c, s)
c.save()
print(OUT.relative_to(ROOT))
