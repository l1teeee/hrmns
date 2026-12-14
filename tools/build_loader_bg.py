"""Build loader background WebP assets from their source PNGs.
Usage: python tools/build_loader_bg.py
"""

import sys
from pathlib import Path

import cv2

from key_sticker import key_cyan

SCENES = ("ola", "tinta", "collage", "hdl", "papel", "crayon")
SHAPES = ("land", "port")
KEYED_SCENES = {"papel"}
REPO_DIR = Path(__file__).resolve().parent.parent
SOURCE_DIR = REPO_DIR / "art-src" / "loader" / "bg"
OUTPUT_DIR = REPO_DIR / "src" / "assets" / "loader" / "bg"


def main():
    for scene in SCENES:
        for shape in SHAPES:
            source = SOURCE_DIR / f"{scene}-{shape}.png"
            if not source.is_file():
                print(source, file=sys.stderr)
                return 1

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    for scene in SCENES:
        for shape in SHAPES:
            source = SOURCE_DIR / f"{scene}-{shape}.png"
            output = OUTPUT_DIR / f"{scene}-{shape}.webp"
            image = cv2.imread(str(source), cv2.IMREAD_COLOR)
            if image is None:
                print(f"Cannot read input image: {source}", file=sys.stderr)
                return 1
            quality = 78
            if scene in KEYED_SCENES:
                image = key_cyan(image)
                quality = 85
            if not cv2.imwrite(str(output), image, [cv2.IMWRITE_WEBP_QUALITY, quality]):
                print(f"Cannot write output image: {output}", file=sys.stderr)
                return 1
            height, width = image.shape[:2]
            print(f"{output} {width}x{height} {output.stat().st_size / 1024:.1f} KB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
