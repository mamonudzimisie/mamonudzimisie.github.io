#!/usr/bin/env python3
"""Okładki w rozmiarze karty (480 px szerokości) → public/covers/card/ + data/coverCards.ts.

Karta w katalogu pokazuje okładkę najwyżej ~210 px szeroką; pełna okładka ma 850 px
i ważyła ~4× więcej, niż trzeba (katalog PL: ~2 MB okładek). 480 px wystarcza
na ekran 2× na komputerze i 3× na telefonie; większym ekranom srcSet podaje pełną.
data/coverCards.ts zapisuje też wymiary pełnej okładki: z nich <img> ma width/height,
więc miejsce na okładkę jest zarezerwowane, zanim się wczyta (układ nie skacze).

Uruchom po dodaniu albo podmianie okładki:

    python3 scripts/cover-cards.py
"""
import pathlib

from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
COVERS = ROOT / 'public' / 'covers'
OUT = COVERS / 'card'
TS = ROOT / 'data' / 'coverCards.ts'
WIDTH = 480


def main() -> None:
    OUT.mkdir(exist_ok=True)
    rows = []
    for path in sorted(COVERS.glob('*.webp')):
        im = Image.open(path).convert('RGB')
        w, h = im.size
        dst = OUT / path.name
        if w > WIDTH:
            im.resize((WIDTH, round(h * WIDTH / w)), Image.LANCZOS).save(dst, 'WEBP', quality=84, method=6)
        else:
            im.save(dst, 'WEBP', quality=84, method=6)
        rows.append(f"  '/covers/{path.name}': {{ w: {w}, h: {h} }},")
    for stale in OUT.glob('*.webp'):
        if not (COVERS / stale.name).exists():
            stale.unlink()
    TS.write_text(
        '// Wygenerowane przez scripts/cover-cards.py — nie edytuj ręcznie.\n'
        '// Wymiary pełnych okładek; wersja na kartę (480 px) leży w /covers/card/.\n'
        'export const COVER_SIZES: Record<string, { w: number; h: number }> = {\n'
        + '\n'.join(rows) + '\n};\n\n'
        'export const CARD_WIDTH = 480;\n\n'
        '// Okładka na kartę: mała wersja jako src, w srcSet także 320 px (cover-thumbs.py) i pełna.\n'
        'export function cardCover(src: string) {\n'
        '  const size = COVER_SIZES[src];\n'
        '  if (!size) return { src };\n'
        "  const card = src.replace('/covers/', '/covers/card/');\n"
        '  return {\n'
        '    src: card,\n'
        "    srcSet: `${src.replace('/covers/', '/covers/thumbs/')} 320w, ${card} ${CARD_WIDTH}w, ${src} ${size.w}w`,\n"
        '    width: CARD_WIDTH,\n'
        '    height: Math.round((size.h * CARD_WIDTH) / size.w),\n'
        '  };\n'
        '}\n\n'
        '// Maleńka okładka (do ~100 px): miniatura 320 px ze scripts/cover-thumbs.py.\n'
        'export function thumbCover(src: string) {\n'
        "  return COVER_SIZES[src] ? src.replace('/covers/', '/covers/thumbs/') : src;\n"
        '}\n',
        encoding='utf-8',
    )
    total = sum(p.stat().st_size for p in OUT.glob('*.webp'))
    print(f'{len(rows)} okładek → covers/card/ ({total // 1024} KB razem), data/coverCards.ts')


if __name__ == '__main__':
    main()
