"""Genera public/images/hero-flow-map.png, usata da components/sections/HeroLiquid.tsx.

R, G = direzione in cui scorre il liquido; B = quanto si muove (0 = fermo).
Le coordinate si riferiscono alla foto hero ridotta a 2420x1512: se cambia la
foto vanno ridisegnate. Uso: python3 scripts/build-hero-flow-map.py
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter

IMAGES = Path(__file__).resolve().parent.parent / "public" / "images"
WORK = (1210, 756)  # meta' delle coordinate di riferimento
OUT = (128, 80)

# Percorsi del liquido, dal centro dello splash verso le punte.
STREAMS = [
    [(1560, 560), (1480, 640), (1330, 790), (1250, 880), (1060, 900), (830, 920), (680, 880),
     (610, 740), (500, 620), (370, 450), (330, 320), (180, 220), (190, 110)],
    [(900, 830), (790, 740), (690, 650), (580, 540)],
    [(1880, 490), (1600, 390), (1400, 350), (1150, 310), (900, 260)],
    [(1300, 780), (1200, 640), (1080, 480), (880, 480)],
    [(1560, 560), (1400, 540), (1270, 560), (1150, 620), (1000, 600)],
    [(1300, 900), (1150, 960), (1000, 980)],
    [(1650, 1250), (1450, 1340), (1300, 1310), (1130, 1180), (1000, 990)],
    [(1400, 1330), (1350, 1420), (1220, 1420), (1130, 1280)],
    [(1890, 850), (1950, 600), (2090, 520), (2200, 480), (2250, 430)],
    [(1960, 880), (2070, 700), (2170, 520)],
    [(1700, 880), (1880, 890), (2050, 960), (2030, 1060), (1850, 1110)],
    [(1650, 1240), (1645, 1330)],
]
# Tappo, etichetta e corpo: devono restare fermi e leggibili.
BOTTLE = [(1690, 105), (1830, 115), (1800, 350), (1895, 440), (1895, 830), (1850, 900), (1850, 1060),
          (1815, 1180), (1700, 1245), (1560, 1270), (1400, 1185), (1305, 1090), (1325, 900),
          (1375, 770), (1470, 680), (1605, 620), (1595, 510), (1480, 420), (1560, 360), (1640, 330)]
CAP_AREA = [(1580, 20), (1920, 20), (1900, 360), (1590, 310)]


def half(points):
    return [(x / 2, y / 2) for x, y in points]


def main():
    photo = Image.open(IMAGES / "image-01-hero.jpeg").convert("L").resize(WORK, Image.LANCZOS)

    # Liquido = dettaglio locale rispetto allo sfondo uniforme.
    detail = ImageChops.difference(photo.filter(ImageFilter.GaussianBlur(1)),
                                   photo.filter(ImageFilter.GaussianBlur(14)))
    liquid = detail.point(lambda v: 255 if v > 7 else 0)
    liquid = liquid.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(41))
    liquid = liquid.filter(ImageFilter.GaussianBlur(14))

    still = Image.new("L", WORK, 0)
    ImageDraw.Draw(still).polygon(half(BOTTLE), fill=255)
    # Margine attorno alla bottiglia, piu' largo sul tappo dove non c'e' liquido:
    # senza, lo spostamento trascinerebbe anche il suo bordo.
    ImageDraw.Draw(still).polygon(half(CAP_AREA), fill=255)
    still = still.filter(ImageFilter.MaxFilter(31)).filter(ImageFilter.GaussianBlur(18))
    amount = np.asarray(liquid, float) / 255 * (1 - np.asarray(still, float) / 255)

    # Direzione: media delle tangenti dei percorsi, pesata sulla distanza.
    w, h = OUT
    ys, xs = np.mgrid[0:h, 0:w]
    px, py = (xs + 0.5) / w * 2420, (ys + 0.5) / h * 1512
    vx, vy = np.zeros((h, w)), np.zeros((h, w))
    for stream in STREAMS:
        for (ax, ay), (bx, by) in zip(stream, stream[1:]):
            length = np.hypot(bx - ax, by - ay)
            for t in np.arange(0, 1, 20 / length):
                d2 = (px - ax - (bx - ax) * t) ** 2 + (py - ay - (by - ay) * t) ** 2
                weight = 1 / (d2 + 900) ** 1.5
                vx += weight * (bx - ax) / length
                vy += weight * (by - ay) / length
    norm = np.hypot(vx, vy) + 1e-12
    small = np.asarray(Image.fromarray((amount * 255).astype("uint8")).resize(OUT, Image.LANCZOS))
    rgb = np.dstack([(vx / norm * 0.5 + 0.5) * 255, (vy / norm * 0.5 + 0.5) * 255, small])
    Image.fromarray(rgb.round().astype("uint8")).save(IMAGES / "hero-flow-map.png", optimize=True)


main()
