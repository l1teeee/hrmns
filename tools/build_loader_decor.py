"""Build transparent loader decor sprites from cyan sheets.
Usage: python tools/build_loader_decor.py
"""

import sys
from pathlib import Path

import cv2
import numpy as np

from key_sticker import fit_size, key_cyan, trim

ROOT = Path(__file__).resolve().parent.parent
SHEET_DIR = ROOT / "art-src" / "loader" / "decor"
OUT_DIR = ROOT / "src" / "assets" / "loader" / "decor"
SCENES = ("ola", "tinta", "collage", "hdl", "crayon")
COLUMNS = 3
ROWS = 2
SPRITE_SIZE = 360
MIN_SPECK_AREA = 30
EDGE_MARGIN = 3


def load_keyed(path):
    image = cv2.imread(str(path), cv2.IMREAD_COLOR)
    if image is None:
        raise SystemExit(f"cannot read {path}")
    return key_cyan(image)


def grid_cells(sheet):
    height, width = sheet.shape[:2]
    for row in range(ROWS):
        for column in range(COLUMNS):
            x0 = column * width // COLUMNS
            x1 = (column + 1) * width // COLUMNS
            y0 = row * height // ROWS
            y1 = (row + 1) * height // ROWS
            yield row * COLUMNS + column + 1, sheet[y0:y1, x0:x1]


def drop_specks(cell):
    cleaned = cell.copy()
    mask = (cleaned[:, :, 3] > 8).astype(np.uint8)
    count, labels, stats, _ = cv2.connectedComponentsWithStats(mask, connectivity=8)
    for component in range(1, count):
        if stats[component, cv2.CC_STAT_AREA] < MIN_SPECK_AREA:
            cleaned[:, :, 3][labels == component] = 0
    return cleaned


def content_box(cell, label):
    mask = (cell[:, :, 3] > 8).astype(np.uint8)
    points = cv2.findNonZero(mask)
    if points is None:
        raise SystemExit(f"{label}: empty cell")
    x, y, width, height = cv2.boundingRect(points)
    cell_height, cell_width = cell.shape[:2]
    if (x < EDGE_MARGIN or y < EDGE_MARGIN or
            cell_width - (x + width) < EDGE_MARGIN or cell_height - (y + height) < EDGE_MARGIN):
        raise SystemExit(f"{label}: element touches the cell edge")
    return x, y, width, height


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for scene in SCENES:
        sheet = load_keyed(SHEET_DIR / f"{scene}.png")
        for number, cell in grid_cells(sheet):
            label = f"{scene}-{number}"
            cell = drop_specks(cell)
            box = content_box(cell, label)
            sprite = fit_size(trim(cell, box), SPRITE_SIZE)
            path = OUT_DIR / f"{label}.webp"
            if not cv2.imwrite(str(path), sprite, [cv2.IMWRITE_WEBP_QUALITY, 90]):
                raise SystemExit(f"cannot write {path}")
            height, width = sprite.shape[:2]
            print(f"{label} {width}x{height} {path.stat().st_size} bytes")
    return 0


if __name__ == "__main__":
    sys.exit(main())
