"""Build a page mask and torn-edge overlay from a cyan-backed source.
Usage: python tools/build_tear_art.py <source.png>
"""

import argparse
import sys
from pathlib import Path

import cv2
import numpy as np

from key_sticker import key_cyan

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "src" / "assets" / "transition"
PAGE_PAPER = ROOT / "src" / "assets" / "hero" / "paper.webp"
RIM_MAX = 70


def load_keyed(path):
    image = cv2.imread(str(path), cv2.IMREAD_COLOR)
    if image is None:
        raise SystemExit(f"cannot read {path}")
    return key_cyan(image)


def drop_cyan_fringe(keyed):
    blue = keyed[:, :, 0].astype(np.int16)
    green = keyed[:, :, 1].astype(np.int16)
    red = keyed[:, :, 2].astype(np.int16)
    fringe = (green - red > 30) & (blue - red > 30)
    result = keyed.copy()
    print(f"dropped {np.count_nonzero(fringe & (result[:, :, 3] > 0))} cyan fringe pixels")
    result[:, :, 3][fringe] = 0
    return result


def check_shape(alpha):
    if np.any(alpha[:, 0] < 255):
        raise SystemExit("tear source: the paper must reach the left edge on every row")
    if np.any(alpha[:, -1] > 0):
        raise SystemExit("tear source: the right edge must be clean cyan on every row")


def tear_profile(alpha):
    inner = np.argmax(alpha < 128, axis=1)
    outer = alpha.shape[1] - 1 - np.argmax((alpha >= 128)[:, ::-1], axis=1)
    return inner, outer


def mask_image(alpha):
    mask = np.zeros((*alpha.shape, 4), dtype=np.uint8)
    mask[:, :, 3] = alpha
    return mask


def inside_distance(alpha):
    return cv2.distanceTransform((alpha >= 128).astype(np.uint8), cv2.DIST_L2, 5)


def pink_weight(bgr):
    return np.clip((0.8 - bgr[..., 1] / np.maximum(bgr[..., 2], 1)) / 0.3, 0, 1)


def paper_body(keyed):
    bgr = keyed[:, :, :3].astype(np.float32)
    alpha = keyed[:, :, 3]
    pink = (pink_weight(bgr) >= 0.5) & (alpha >= 128)
    _, labels = cv2.connectedComponents(pink.astype(np.uint8), connectivity=4)
    body_labels = np.unique(labels[:, 0][pink[:, 0]])
    body = np.isin(labels, body_labels)
    _, labels = cv2.connectedComponents((~body).astype(np.uint8), connectivity=4)
    open_labels = np.unique(labels[alpha < 128])
    body |= ~np.isin(labels, open_labels)
    return body


def recolor_pink(keyed, distance):
    page = cv2.imread(str(PAGE_PAPER), cv2.IMREAD_COLOR)
    if page is None:
        raise SystemExit(f"cannot read {PAGE_PAPER}")
    page_mean = page.mean(axis=(0, 1))
    bgr = keyed[:, :, :3].astype(np.float32)
    weight = pink_weight(bgr)
    source_mean = bgr[(weight == 1) & (distance > RIM_MAX)].mean(axis=0)
    gain = page_mean / source_mean
    print(f"pink gain b={gain[0]:.3f} g={gain[1]:.3f} r={gain[2]:.3f}")
    recolored = keyed.copy()
    recolored[:, :, :3] = np.clip(np.round(bgr * (1 + weight[..., None] * (gain - 1))), 0, 255).astype(np.uint8)
    return recolored


def edge_image(keyed):
    alpha = keyed[:, :, 3]
    distance = inside_distance(alpha)
    recolored = recolor_pink(keyed, distance)
    body = paper_body(keyed)
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
    near = cv2.dilate(body.astype(np.uint8), kernel).astype(bool)
    weight = pink_weight(keyed[:, :, :3].astype(np.float32))
    cut = np.where(body, 1.0, np.where(near, weight, 0.0))
    cut[distance > RIM_MAX] = 1.0
    recolored[:, :, 3] = np.round(alpha * (1 - cut)).astype(np.uint8)
    print(f"kept {np.count_nonzero(recolored[:, :, 3] > 0)} overlay pixels")
    return recolored


def write_webp(path, image, quality):
    if not cv2.imwrite(str(path), image, [cv2.IMWRITE_WEBP_QUALITY, quality]):
        raise SystemExit(f"cannot write {path}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    args = parser.parse_args()

    keyed = load_keyed(args.source)
    keyed = drop_cyan_fringe(keyed)
    alpha = keyed[:, :, 3]
    check_shape(alpha)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    mask_path = OUT_DIR / "tear-mask.webp"
    edge_path = OUT_DIR / "tear-edge.webp"
    write_webp(mask_path, mask_image(alpha), 101)
    write_webp(edge_path, edge_image(keyed), 92)

    height, width = alpha.shape
    inner, outer = tear_profile(alpha)
    print(f"size {width}x{height}")
    print(f"inner top {inner[0] / width:.3f} bottom {inner[-1] / width:.3f} min {inner.min() / width:.3f} max {inner.max() / width:.3f}")
    print(f"outer max {outer.max() / width:.3f}")
    print(f"wrote {mask_path} {mask_path.stat().st_size} bytes")
    print(f"wrote {edge_path} {edge_path.stat().st_size} bytes")
    return 0


if __name__ == "__main__":
    sys.exit(main())
