"""Drop detached lower components (splashes, sparkles) from an RGBA sticker while keeping the body and upper action lines.
Usage: python tools/drop_detached_bits.py <input.webp> <output.webp> --keep-above 340
"""

import argparse
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

ALPHA_THRESHOLD = 16
DROP_DILATE_ITER = 3
KEEP_PROTECT_ITER = 2
WEBP_QUALITY = 90


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--keep-above", type=int, default=340)
    args = parser.parse_args()

    rgba = np.array(Image.open(args.input).convert("RGBA"), dtype=np.uint8)
    alpha = rgba[:, :, 3]
    solid = alpha > ALPHA_THRESHOLD

    num_labels, labels, stats, _ = cv2.connectedComponentsWithStats(
        solid.astype(np.uint8), connectivity=8
    )
    if num_labels <= 1:
        print(f"No opaque components found: {args.input}", file=sys.stderr)
        return 1

    body = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
    kept = [body]
    dropped_boxes = []
    for label in range(1, num_labels):
        if label == body:
            continue
        top = int(stats[label, cv2.CC_STAT_TOP])
        if top < args.keep_above:
            kept.append(label)
        else:
            left = int(stats[label, cv2.CC_STAT_LEFT])
            width = int(stats[label, cv2.CC_STAT_WIDTH])
            height = int(stats[label, cv2.CC_STAT_HEIGHT])
            dropped_boxes.append((left, top, width, height))

    kept_mask = np.isin(labels, kept)
    drop = solid & ~kept_mask

    kernel = np.ones((3, 3), np.uint8)
    drop_dilated = cv2.dilate(drop.astype(np.uint8), kernel, iterations=DROP_DILATE_ITER) > 0
    kept_dilated = cv2.dilate(kept_mask.astype(np.uint8), kernel, iterations=KEEP_PROTECT_ITER) > 0
    drop_final = drop_dilated & ~kept_dilated

    output = rgba.copy()
    output[drop_final, 3] = 0

    args.output.parent.mkdir(parents=True, exist_ok=True)
    Image.fromarray(output, mode="RGBA").save(
        args.output, format="WEBP", quality=WEBP_QUALITY, method=6
    )
    height, width = output.shape[:2]
    print(
        f"{args.output} {width}x{height} dropped={len(dropped_boxes)} "
        f"kept_detached={len(kept) - 1} boxes={dropped_boxes}"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
