"""Create animated variants of a paper frame.
Usage: python tools/boil_paper_frame.py <frame.webp> <output-prefix> [--frames 3]
"""

import argparse
import sys
from pathlib import Path

import cv2
import numpy as np

AMPLITUDE = 3.0
SMOOTHNESS = 9.0
WEBP_QUALITY = 90


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("frame", type=Path)
    parser.add_argument("output_prefix", type=Path)
    parser.add_argument("--frames", type=int, default=3)
    args = parser.parse_args()

    image = cv2.imread(str(args.frame), cv2.IMREAD_UNCHANGED)
    if image is None or image.dtype != np.uint8 or image.ndim != 3 or image.shape[2] != 4:
        print(f"Expected a 4-channel uint8 image: {args.frame}", file=sys.stderr)
        return 1

    height, width = image.shape[:2]
    premultiplied = image.astype(np.float32)
    alpha = premultiplied[:, :, 3:4] / 255
    premultiplied[:, :, :3] *= alpha
    grid_x, grid_y = np.meshgrid(
        np.arange(width, dtype=np.float32), np.arange(height, dtype=np.float32)
    )

    for n in range(1, args.frames + 1):
        rng = np.random.default_rng(n)
        noise = rng.standard_normal((height, width)).astype(np.float32)
        smooth = cv2.GaussianBlur(noise, (0, 0), SMOOTHNESS)
        dx = smooth / smooth.std() * AMPLITUDE
        noise = rng.standard_normal((height, width)).astype(np.float32)
        smooth = cv2.GaussianBlur(noise, (0, 0), SMOOTHNESS)
        dy = smooth / smooth.std() * AMPLITUDE

        warped = cv2.remap(
            premultiplied, grid_x + dx, grid_y + dy, cv2.INTER_LINEAR,
            borderMode=cv2.BORDER_REPLICATE,
        )
        alpha = warped[:, :, 3:4]
        scale = np.divide(255.0, alpha, out=np.zeros_like(alpha), where=alpha > 0)
        colour = np.clip(warped[:, :, :3] * scale, 0, 255)
        output = np.concatenate((colour, np.clip(alpha, 0, 255)), axis=2).astype(np.uint8)
        path = f"{args.output_prefix}-{n}.webp"
        cv2.imwrite(path, output, [cv2.IMWRITE_WEBP_QUALITY, WEBP_QUALITY])
        print(f"{path} {width}x{height}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
