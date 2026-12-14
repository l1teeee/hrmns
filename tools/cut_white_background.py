"""Cut a sticker out of a flat white background: white regions touching the image border become transparent.
Usage: python tools/cut_white_background.py <input> <output.webp>
"""

import argparse
import sys
from pathlib import Path

import cv2
import numpy as np

WHITE_THRESHOLD = 235
WEBP_QUALITY = 90


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()

    image = cv2.imread(str(args.source), cv2.IMREAD_COLOR)
    if image is None:
        print(f"Cannot read image: {args.source}", file=sys.stderr)
        return 1

    near_white = np.all(image >= WHITE_THRESHOLD, axis=2)
    _, labels = cv2.connectedComponents(near_white.astype(np.uint8), connectivity=8)
    border = np.concatenate((labels[0, :], labels[-1, :], labels[:, 0], labels[:, -1]))
    background = np.unique(border[border != 0])
    alpha = np.where(np.isin(labels, background) & near_white, 0, 255).astype(np.uint8)

    ys, xs = np.where(alpha == 255)
    if ys.size == 0:
        print(f"No foreground found: {args.source}", file=sys.stderr)
        return 1

    y0, y1 = int(ys.min()), int(ys.max()) + 1
    x0, x1 = int(xs.min()), int(xs.max()) + 1
    bgra = np.dstack((image[y0:y1, x0:x1], alpha[y0:y1, x0:x1]))

    args.output.parent.mkdir(parents=True, exist_ok=True)
    if not cv2.imwrite(str(args.output), bgra, [cv2.IMWRITE_WEBP_QUALITY, WEBP_QUALITY]):
        print(f"Cannot write: {args.output}", file=sys.stderr)
        return 1

    height, width = bgra.shape[:2]
    print(f"{args.output} {width}x{height}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
