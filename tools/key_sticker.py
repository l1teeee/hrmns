"""Key a cyan background from a sticker into a transparent WebP.
Usage: python tools/key_sticker.py <input.png> <output.webp> [--size 720]
Removes cyan spill from the cut edge.
"""

import argparse
import sys
from pathlib import Path

import cv2
import numpy as np

CYAN_BGR = np.array([255, 255, 0])
TRIM_PADDING = 8


def key_cyan(image):
    """Return a BGRA copy of a BGR image whose flat cyan background is transparent."""
    image = image.copy()
    background = (image[:, :, 0] > 180) & (image[:, :, 1] > 180) & (image[:, :, 2] < 90)
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))
    dilated = cv2.dilate(background.astype(np.uint8), kernel, iterations=2).astype(bool)
    edge = dilated & ~background
    alpha = np.full(image.shape[:2], 255, dtype=np.uint8)
    alpha[background] = 0
    pixels = image[edge].astype(np.float32)
    edge_alpha = np.clip(1 - (pixels[:, 0] - pixels[:, 2]) / 255, 0, 1)
    visible = edge_alpha >= 0.02
    colors = np.zeros_like(pixels)
    colors[visible] = np.clip(
        (pixels[visible] - (1 - edge_alpha[visible, None]) * CYAN_BGR) / edge_alpha[visible, None],
        0,
        255,
    )
    edge_alpha[~visible] = 0
    image[edge] = colors.astype(np.uint8)
    alpha[edge] = (edge_alpha * 255).astype(np.uint8)
    return np.dstack((image, alpha))


def trim(sticker, box):
    """Crop a BGRA image to box (x, y, width, height) and pad it with transparent pixels."""
    x, y, width, height = box
    cropped = sticker[y:y + height, x:x + width]
    return cv2.copyMakeBorder(
        cropped, TRIM_PADDING, TRIM_PADDING, TRIM_PADDING, TRIM_PADDING, cv2.BORDER_CONSTANT, value=(0, 0, 0, 0)
    )


def fit_size(sticker, size):
    """Scale a BGRA image down so its longest side is at most size, without dark fringes."""
    height, width = sticker.shape[:2]
    if max(width, height) <= size:
        return sticker
    scale = size / max(width, height)
    premultiplied = sticker.astype(np.float32)
    premultiplied[:, :, :3] *= premultiplied[:, :, 3:4] / 255
    resized = cv2.resize(premultiplied, (round(width * scale), round(height * scale)), interpolation=cv2.INTER_AREA)
    resized_alpha = resized[:, :, 3]
    visible = resized_alpha > 0
    resized[:, :, :3][visible] = np.clip(resized[:, :, :3][visible] * 255 / resized_alpha[visible, None], 0, 255)
    resized[:, :, :3][~visible] = 0
    return resized.astype(np.uint8)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--size", type=int, default=720)
    args = parser.parse_args()

    image = cv2.imread(str(args.input), cv2.IMREAD_COLOR)
    if image is None:
        print(f"Cannot read input image: {args.input}", file=sys.stderr)
        return 1

    sticker = key_cyan(image)
    sticker = trim(sticker, cv2.boundingRect(cv2.findNonZero(sticker[:, :, 3])))
    sticker = fit_size(sticker, args.size)

    args.output.parent.mkdir(parents=True, exist_ok=True)
    cv2.imwrite(str(args.output), sticker, [cv2.IMWRITE_WEBP_QUALITY, 90])
    height, width = sticker.shape[:2]
    print(f"{args.output} {width}x{height}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
