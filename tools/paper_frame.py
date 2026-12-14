"""Split a printed paper scan into a borderless base texture and a transparent worn-edge frame.
Usage: python tools/paper_frame.py <input.png> <base.webp> <frame.webp> [--band 48]
The frame keeps only the cream worn edge inside the outer band and is meant for a CSS
border-image 9-slice whose slice equals the band.
"""

import argparse
import sys
from pathlib import Path

import cv2
import numpy as np

CREAM_GREEN_MIN = 150
CREAM_GREEN_RANGE = 40
BAND_FADE = 12


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path)
    parser.add_argument("base", type=Path)
    parser.add_argument("frame", type=Path)
    parser.add_argument("--band", type=int, default=48)
    args = parser.parse_args()

    image = cv2.imread(str(args.input), cv2.IMREAD_COLOR)
    if image is None:
        print(f"Cannot read input image: {args.input}", file=sys.stderr)
        return 1

    height, width = image.shape[:2]
    band = args.band
    base = image[band:height - band, band:width - band]

    green = image[:, :, 1].astype(np.float32)
    cream = np.clip((green - CREAM_GREEN_MIN) / CREAM_GREEN_RANGE, 0, 1)
    rows, cols = np.mgrid[0:height, 0:width]
    edge_distance = np.minimum(
        np.minimum(cols, width - 1 - cols), np.minimum(rows, height - 1 - rows)
    ).astype(np.float32)
    in_band = np.clip((band - edge_distance) / BAND_FADE, 0, 1)
    alpha = (cream * in_band * 255).astype(np.uint8)
    frame = np.dstack((image, alpha))

    args.base.parent.mkdir(parents=True, exist_ok=True)
    args.frame.parent.mkdir(parents=True, exist_ok=True)
    cv2.imwrite(str(args.base), base, [cv2.IMWRITE_WEBP_QUALITY, 82])
    cv2.imwrite(str(args.frame), frame, [cv2.IMWRITE_WEBP_QUALITY, 90])
    print(f"{args.base} {base.shape[1]}x{base.shape[0]}")
    print(f"{args.frame} {width}x{height}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
