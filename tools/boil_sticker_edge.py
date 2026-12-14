"""Create boil variants of a cut-out sticker: only its outer edge moves, the inside stays put.
Usage: python tools/boil_sticker_edge.py <sticker.webp> <output-prefix> [--frames 3] [--amplitude 2.5]
"""

import argparse
import sys
from pathlib import Path

import cv2
import numpy as np

AMPLITUDE = 2.5
SMOOTHNESS = 9.0
RING = 8
WEBP_QUALITY = 90


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("sticker", type=Path)
    parser.add_argument("output_prefix", type=Path)
    parser.add_argument("--frames", type=int, default=3)
    parser.add_argument("--amplitude", type=float, default=AMPLITUDE)
    args = parser.parse_args()

    image = cv2.imread(str(args.sticker), cv2.IMREAD_UNCHANGED)
    if image is None or image.dtype != np.uint8 or image.ndim != 3 or image.shape[2] != 4:
        print(f"Expected a 4-channel uint8 image: {args.sticker}", file=sys.stderr)
        return 1

    alpha = image[:, :, 3]
    near_edge = cv2.dilate(
        (alpha == 0).astype(np.uint8), np.ones((2 * RING + 1, 2 * RING + 1), np.uint8)
    ) > 0
    ring = (alpha == 255) & near_edge
    if not ring.any():
        print(f"No opaque edge pixels found: {args.sticker}", file=sys.stderr)
        return 1
    outline = np.median(image[:, :, :3][ring], axis=0)
    colour = image[:, :, :3].copy()
    colour[alpha == 0] = outline

    height, width = image.shape[:2]
    grid_x, grid_y = np.meshgrid(
        np.arange(width, dtype=np.float32), np.arange(height, dtype=np.float32)
    )

    for n in range(1, args.frames + 1):
        rng = np.random.default_rng(n)
        noise = rng.standard_normal((height, width)).astype(np.float32)
        smooth = cv2.GaussianBlur(noise, (0, 0), SMOOTHNESS)
        dx = smooth / smooth.std() * args.amplitude
        noise = rng.standard_normal((height, width)).astype(np.float32)
        smooth = cv2.GaussianBlur(noise, (0, 0), SMOOTHNESS)
        dy = smooth / smooth.std() * args.amplitude

        warped = cv2.remap(
            alpha.astype(np.float32), grid_x + dx, grid_y + dy, cv2.INTER_LINEAR,
            borderMode=cv2.BORDER_REPLICATE,
        )
        output = np.dstack((colour, np.clip(warped, 0, 255).astype(np.uint8)))
        path = f"{args.output_prefix}-{n}.webp"
        cv2.imwrite(path, output, [cv2.IMWRITE_WEBP_QUALITY, WEBP_QUALITY])
        print(f"{path} {width}x{height}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
