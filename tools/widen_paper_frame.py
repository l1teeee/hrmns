"""Blend a paper frame into a solid cream margin.
Usage: python tools/widen_paper_frame.py <frame.webp> <wide.webp> [--margin 26]
"""

import argparse
import sys
from pathlib import Path

import cv2
import numpy as np

RIM_BGR = (204, 220, 253)
FADE_END = 6
FADE_LENGTH = 3
WEBP_QUALITY = 90


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("frame", type=Path)
    parser.add_argument("wide", type=Path)
    parser.add_argument("--margin", type=int, default=26)
    args = parser.parse_args()

    image = cv2.imread(str(args.frame), cv2.IMREAD_UNCHANGED)
    if image is None or image.dtype != np.uint8 or image.ndim != 3 or image.shape[2] != 4:
        print(f"Expected a 4-channel uint8 image: {args.frame}", file=sys.stderr)
        return 1

    height, width = image.shape[:2]
    rows, cols = np.mgrid[0:height, 0:width]
    edge_distance = np.minimum(
        np.minimum(cols, width - 1 - cols), np.minimum(rows, height - 1 - rows)
    ).astype(np.float32)
    cover = np.clip((FADE_END - edge_distance) / FADE_LENGTH, 0, 1)
    alpha = image[:, :, 3].astype(np.float32) / 255
    out_alpha = cover + (1 - cover) * alpha

    frame = image.copy()
    blend = cover > 0
    frame[blend, :3] = (
        (cover[blend, None] * np.array(RIM_BGR)
         + (1 - cover[blend, None]) * alpha[blend, None] * image[blend, :3])
        / out_alpha[blend, None]
    ).astype(np.uint8)
    frame[blend, 3] = (out_alpha[blend] * 255).astype(np.uint8)

    margin = args.margin
    wide = np.empty((height + 2 * margin, width + 2 * margin, 4), dtype=np.uint8)
    wide[:, :, :3] = RIM_BGR
    wide[:, :, 3] = 255
    wide[margin:margin + height, margin:margin + width] = frame

    cv2.imwrite(str(args.wide), wide, [cv2.IMWRITE_WEBP_QUALITY, WEBP_QUALITY])
    print(f"{args.wide} {wide.shape[1]}x{wide.shape[0]}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
