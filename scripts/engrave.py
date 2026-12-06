#!/usr/bin/env python3
"""Turn a line engraving into two tintable masks for the site.

    python3 scripts/engrave.py SOURCE.png NAME

Writes assets/images/NAME-ink.webp   (opaque where the ink is; used in the light theme)
   and assets/images/NAME-paper.webp (opaque where the paper is; used in the dark theme).

Both carry only an alpha channel that matters: the page colours them with CSS
(see .engraving in assets/css/main.css), so the art always matches the theme.
The soft edge fade is added in CSS too. Needs Pillow and NumPy.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

WIDTH = 880    # output width in px (shown at up to ~460px, so this covers most 2x screens)
GAMMA = 0.85   # below 1 thickens the ink slightly
GLOW = 1.5     # above 1 dims plain paper so highlights stand out in the dark theme
HALO = 0.22    # how much nearby ink it takes to fully light the paper (dark theme)


def main(src, name):
    img = Image.open(src).convert("L")
    h = round(img.height * WIDTH / img.width)
    lum = np.asarray(img.resize((WIDTH, h), Image.LANCZOS), dtype=np.float32) / 255.0

    # Ink mask: stretch levels so the darkest ink is 0 and plain paper is 1.
    ink_level, paper_level = np.percentile(lum, 2), np.percentile(lum, 85)
    ink = (1.0 - np.clip((lum - ink_level) / (paper_level - ink_level), 0.0, 1.0)) ** GAMMA

    # Paper mask: stretch to the brightest highlights instead, so anything
    # lighter than the paper (a glow, rays of light) stays brighter than it.
    glow_level = np.percentile(lum, 99.7)
    paper = np.clip((lum - ink_level) / (glow_level - ink_level), 0.0, 1.0) ** GLOW

    # Light the paper only where there is drawing nearby, so art on a mostly
    # empty sheet glows around the figure instead of showing as a pale box.
    def blur(a, radius):
        im = Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8), "L")
        return np.asarray(im.filter(ImageFilter.GaussianBlur(radius)), dtype=np.float32) / 255.0

    near = np.clip(blur(ink, WIDTH * 0.03) / HALO, 0.0, 1.0)
    paper = paper * blur(near * near * (3 - 2 * near), WIDTH * 0.04)

    out = Path(__file__).resolve().parent.parent / "assets" / "images"
    out.mkdir(parents=True, exist_ok=True)
    for kind, alpha in (("ink", ink), ("paper", paper)):
        a = Image.fromarray((alpha * 255).astype(np.uint8), "L")
        rgba = Image.merge("RGBA", (Image.new("L", a.size, 0),) * 3 + (a,))
        path = out / f"{name}-{kind}.webp"
        rgba.save(path, "WEBP", quality=50, alpha_quality=(45 if kind == "ink" else 62), method=6)
        print(path, path.stat().st_size // 1024, "KB")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
