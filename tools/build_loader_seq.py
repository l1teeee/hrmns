"""Build full-canvas transparent loader frames.
Usage: python tools/build_loader_seq.py
"""

import sys
from pathlib import Path

import cv2
import numpy as np

from key_sticker import fit_size, key_cyan

SCENES = ("s1-ola", "s2-tinta", "s3-collage", "s4-hdl", "s5-papel", "s6-crayon")
FRAME_COUNT = 6
SIZE = 640
SOURCE_DIR = Path("art-src/loader/seq")
OUTPUT_DIR = Path("src/assets/loader")
EDGE_BAND = 4


def build_frame(source: Path, output: Path) -> str:
    image = cv2.imread(str(source), cv2.IMREAD_COLOR)
    if image is None:
        raise ValueError(f"Cannot read input image: {source}")
    height, width = image.shape[:2]
    if width != height:
        raise ValueError(f"Input image is not square: {source}")
    if width < SIZE:
        raise ValueError(f"Input image is smaller than {SIZE}: {source}")

    frame = fit_size(key_cyan(image), SIZE)
    output.parent.mkdir(parents=True, exist_ok=True)
    cv2.imwrite(str(output), frame, [cv2.IMWRITE_WEBP_QUALITY, 90])
    frame = cv2.imread(str(output), cv2.IMREAD_UNCHANGED)
    height, width = frame.shape[:2]
    edge_band = np.zeros((height, width), dtype=bool)
    edge_band[:EDGE_BAND, :] = True
    edge_band[-EDGE_BAND:, :] = True
    edge_band[:, :EDGE_BAND] = True
    edge_band[:, -EDGE_BAND:] = True
    edge = np.count_nonzero(edge_band & (frame[:, :, 3] > 0))
    cyan = np.count_nonzero(
        (frame[:, :, 3] > 128)
        & (frame[:, :, 0] > 150)
        & (frame[:, :, 1] > 150)
        & (frame[:, :, 2] < 110)
    )
    return f"{output} {width}x{height} edge={edge} cyan={cyan}"


def main() -> int:
    try:
        for scene in SCENES:
            for n in range(1, FRAME_COUNT + 1):
                source = SOURCE_DIR / scene / f"f{n}.png"
                output = OUTPUT_DIR / scene / f"f{n}.webp"
                print(build_frame(source, output))
    except ValueError as error:
        print(error, file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
