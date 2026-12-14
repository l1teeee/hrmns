"""Remove pink halftone ink dots and haze from aged paper textures.
Usage: python tools/remove_halftone_ink.py <input.webp> <output.webp>
"""

import argparse
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

GRAIN_SIGMA = 3.0
INPAINT_RADIUS = 6
SOFT_SIGMA = 2.0
HAZE_SIGMA = 20.0
WEBP_QUALITY = 90


def count_pink(img: np.ndarray) -> int:
    r = img[:, :, 0].astype(np.int16)
    g = img[:, :, 1].astype(np.int16)
    b = img[:, :, 2].astype(np.int16)
    return int((((r - g) > 50) & ((b - g) > -35)).sum())


def build_grain(rgb: np.ndarray) -> np.ndarray:
    height, width = rgb.shape[:2]
    donor = rgb[:, width // 2 :].astype(np.float32)
    grain_tile = donor - cv2.GaussianBlur(donor, (0, 0), GRAIN_SIGMA)
    reps = (width + donor.shape[1] - 1) // donor.shape[1]
    return np.tile(grain_tile, (1, reps, 1))[:, :width]


def inpaint_with_grain(img: np.ndarray, mask: np.ndarray, grain: np.ndarray) -> np.ndarray:
    res = cv2.inpaint(img, mask, INPAINT_RADIUS, cv2.INPAINT_TELEA)
    soft = cv2.GaussianBlur(mask.astype(np.float32) / 255.0, (0, 0), SOFT_SIGMA)[..., None]
    return np.clip(res.astype(np.float32) + grain * soft, 0, 255).astype(np.uint8)


def remove_halftone_ink(rgb: np.ndarray) -> np.ndarray:
    width = rgb.shape[1]
    grain = build_grain(rgb)
    kernel = np.ones((3, 3), np.uint8)

    # Pass 1: saturated ink
    r = rgb[:, :, 0].astype(np.int16)
    g = rgb[:, :, 1].astype(np.int16)
    b = rgb[:, :, 2].astype(np.int16)
    mask = (((r - g) > 44) & ((b - g) > -40)).astype(np.uint8) * 255
    mask = cv2.dilate(mask, kernel, iterations=2)
    img = inpaint_with_grain(rgb, mask, grain)

    # Pass 2: faint dots (two passes)
    for _ in range(2):
        f = img.astype(np.float32)
        loc = cv2.medianBlur(img, 21).astype(np.float32)
        d_rg = (f[:, :, 0] - f[:, :, 1]) - (loc[:, :, 0] - loc[:, :, 1])
        mask = ((d_rg > 7) & ((loc[:, :, 1] - f[:, :, 1]) > 6)).astype(np.uint8) * 255
        mask = cv2.dilate(mask, kernel, iterations=1)
        img = inpaint_with_grain(img, mask, grain)

    # Pass 3: pink haze
    f = img.astype(np.float32)
    ref_rg = float(np.median(f[:, width // 2 :, 0] - f[:, width // 2 :, 1]))
    low = cv2.GaussianBlur(f, (0, 0), HAZE_SIGMA)
    excess = np.clip((low[:, :, 0] - low[:, :, 1]) - ref_rg - 4.0, 0.0, None)
    f[:, :, 1] += excess * 0.85
    f[:, :, 2] += excess * 0.85 * 0.6
    return np.clip(f, 0, 255).astype(np.uint8)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()

    rgb = np.array(Image.open(args.input).convert("RGB"), dtype=np.uint8)
    before = count_pink(rgb)
    cleaned = remove_halftone_ink(rgb)
    after = count_pink(cleaned)

    args.output.parent.mkdir(parents=True, exist_ok=True)
    Image.fromarray(cleaned, mode="RGB").save(
        args.output, format="WEBP", quality=WEBP_QUALITY, method=6
    )
    height, width = cleaned.shape[:2]
    print(f"{args.output} {width}x{height} pink pixels before/after: {before}/{after}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
