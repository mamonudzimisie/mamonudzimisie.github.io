#!/usr/bin/env python3
"""Lekkie fonty strony → public/fonts/*.woff2 (z plików Google Fonts w scripts/fonts/zrodla-www).

Newsreader: oś opsz (kształt zależny od rozmiaru) przypięta do OPSZ, grubości 400–600.
Inter: grubości 400–700. Pliki „ext” mają tylko Latin Extended-A (polski, niemiecki,
romanizacja z makronami), bez rzadkich alfabetów. Deklaracje: app/globals.css.
Po zmianie zawartości podbij VERSION tutaj, w app/globals.css i w app/layout.tsx.

    /usr/bin/python3 scripts/make_web_fonts.py     # potrzebuje fontTools i brotli
"""
import io
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'scripts/fonts/zrodla-www'
OUT = ROOT / 'public/fonts'
VERSION = 'v1'
OPSZ = 32
EXT = set(range(0x100, 0x180)) | set(range(0x218, 0x21C)) | {0x1E9E}

FONTS = {
    'Newsreader-latin': {'opsz': OPSZ, 'wght': (400, 600)},
    'Newsreader-latin-ext': {'opsz': OPSZ, 'wght': (400, 600)},
    'Newsreader-Italic-latin': {'opsz': OPSZ, 'wght': (400, 600)},
    'Newsreader-Italic-latin-ext': {'opsz': OPSZ, 'wght': (400, 600)},
    'Inter-latin': {'wght': (400, 700)},
    'Inter-latin-ext': {'wght': (400, 700)},
}


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for name, limits in FONTS.items():
        src = SRC / f'{name}.woff2'
        font = TTFont(src, recalcTimestamp=False)
        if 'opsz' not in {a.axisTag for a in font['fvar'].axes}:
            limits = {k: v for k, v in limits.items() if k != 'opsz'}
        font = instancer.instantiateVariableFont(font, limits)
        if name.endswith('-ext'):
            # Zapis i odczyt: subsetter nie radzi sobie z fontem prosto z instancera.
            buf = io.BytesIO()
            font.flavor = None
            font.save(buf)
            buf.seek(0)
            font = TTFont(buf, recalcTimestamp=False)
            opts = subset.Options()
            opts.layout_features = ['*']
            opts.name_IDs = ['*']
            opts.notdef_outline = True
            s = subset.Subsetter(opts)
            s.populate(unicodes=EXT & set(font.getBestCmap()))
            s.subset(font)
        font.flavor = 'woff2'
        dst = OUT / f'{name}.{VERSION}.woff2'
        font.save(dst)
        print(f'{dst.name}: {src.stat().st_size // 1024} → {dst.stat().st_size // 1024} KB')


if __name__ == '__main__':
    main()
