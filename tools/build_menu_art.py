"""Build the Menu section assets: transparent stickers keyed from cyan sources and opaque paper textures.
Usage: python tools/build_menu_art.py
"""

import sys
from pathlib import Path

import cv2
import numpy as np

from key_sticker import fit_size, key_cyan, trim

ROOT = Path(__file__).resolve().parent.parent
SOURCE_DIR = ROOT / "art-src" / "menu" / "gen"
OUTPUT_DIR = ROOT / "src" / "assets" / "menu"

# (source file, output file, longest side in pixels)
STICKERS = [
    ("wordmark-b.png", "wordmark.webp", 1400),
    ("surfer.png", "surfer.webp", 1400),
    ("fish.png", "fish.webp", 900),
    ("cocktail.png", "cocktail.webp", 700),
    ("lime.png", "lime.webp", 500),
]

# (source file, output file); papers keep their generated size
PAPERS = [
    ("paper-wide.png", "paper-wide.webp"),
    ("paper-tall.png", "paper-tall.webp"),
]

# The torn edge keeps the full width and only the band around the tear, so the page can lay it over the section above.
TORN_EDGE = ("torn-edge-a.png", "torn-edge.webp")
TORN_MARGIN_TOP = 8
TORN_BAND_HEIGHT = 168

STICKER_QUALITY = 90
PAPER_QUALITY = 82


def read_source(name):
    path = SOURCE_DIR / name
    image = cv2.imread(str(path), cv2.IMREAD_COLOR)
    if image is None:
        raise FileNotFoundError(f"Cannot read source image: {path}")
    return image


def write_webp(image, name, quality):
    path = OUTPUT_DIR / name
    if not cv2.imwrite(str(path), image, [cv2.IMWRITE_WEBP_QUALITY, quality]):
        raise OSError(f"Cannot write {path}")
    height, width = image.shape[:2]
    print(f"{path.relative_to(ROOT).as_posix()} {width}x{height}")


def build_sticker(source, output, size):
    sticker = key_cyan(read_source(source))
    sticker = trim(sticker, cv2.boundingRect(cv2.findNonZero(sticker[:, :, 3])))
    write_webp(fit_size(sticker, size), output, STICKER_QUALITY)


def build_torn_edge(source, output):
    sticker = key_cyan(read_source(source))
    opaque_rows = np.nonzero(sticker[:, :, 3].max(axis=1) > 0)[0]
    top = max(int(opaque_rows[0]) - TORN_MARGIN_TOP, 0)
    write_webp(sticker[top:top + TORN_BAND_HEIGHT], output, STICKER_QUALITY)


def main():
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    for source, output, size in STICKERS:
        build_sticker(source, output, size)
    for source, output in PAPERS:
        write_webp(read_source(source), output, PAPER_QUALITY)
    build_torn_edge(*TORN_EDGE)
    return 0


if __name__ == "__main__":
    sys.exit(main())
