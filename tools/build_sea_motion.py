"""Key eight-pose creature sheets and pack them into responsive animation strips.

Usage: python tools/build_sea_motion.py [species ...]
Inputs are four-column, two-row Gemini sheets. Every pose uses the same crop
and output size so tentacle and flipper movement never changes the CSS box.
"""

import argparse
from pathlib import Path

import cv2
import numpy as np

from key_sticker import fit_size, key_cyan, trim

SOURCE_DIR = Path("art-src/wave/motion-gen")
OUTPUT_DIR = Path("src/assets/wave/motion")
SPECIES = (
    "octopus", "turtle", "jellyfish", "jellyfish-orange", "whale", "manta",
    "fish", "fish-gold", "fish-pink", "angelfish", "crab", "seahorse",
    "pufferfish", "eel", "anemone", "shell",
)
FRAME_SIZE = 420
ALIGN_PADDING = 128
# Match an unmoving face, not the limbs, so strokes keep their full range.
ANCHORS = {
    "octopus": (0.48, 0.27, 0.64, 0.40),
    "turtle": (0.78, 0.44, 0.95, 0.56),
    "whale": (0.73, 0.42, 0.89, 0.54),
    "manta": (0.42, 0.26, 0.59, 0.48),
    "fish": (0.72, 0.57, 0.88, 0.70),
    "fish-gold": (0.66, 0.42, 0.90, 0.66),
    "fish-pink": (0.70, 0.45, 0.92, 0.63),
    "pufferfish": (0.30, 0.62, 0.65, 0.85),
    "jellyfish-orange": (0.45, 0.17, 0.80, 0.37),
    "crab": (0.33, 0.45, 0.67, 0.72),
}


def register_poses(cells, species):
    if species not in ANCHORS:
        return cells
    height, width = cells[0].shape[:2]
    left, top, right, bottom = ANCHORS[species]
    x0, x1 = round(left * width), round(right * width)
    y0, y1 = round(top * height), round(bottom * height)
    template = cells[0][y0:y1, x0:x1]
    registered = []
    for index, cell in enumerate(cells):
        matches = cv2.matchTemplate(cell, template, cv2.TM_CCOEFF_NORMED)
        _, confidence, _, location = cv2.minMaxLoc(matches)
        dx, dy = x0 - location[0], y0 - location[1]
        if confidence < 0.45 or abs(dx) >= ALIGN_PADDING or abs(dy) >= ALIGN_PADDING:
            raise ValueError(f"{species} pose {index}: unreliable anchor {confidence:.2f}, shift {dx},{dy}")
        transform = np.float32([[1, 0, dx + ALIGN_PADDING], [0, 1, dy + ALIGN_PADDING]])
        registered.append(cv2.warpAffine(
            cell, transform, (width + 2 * ALIGN_PADDING, height + 2 * ALIGN_PADDING),
            flags=cv2.INTER_NEAREST, borderMode=cv2.BORDER_CONSTANT, borderValue=(255, 255, 0),
        ))
    return registered


def read_poses(species):
    path = SOURCE_DIR / f"{species}.png"
    sheet = cv2.imread(str(path), cv2.IMREAD_COLOR)
    if sheet is None:
        raise FileNotFoundError(path)
    height, width = sheet.shape[:2]
    cell_width = width // 4
    cell_height = height // 2
    cells = []
    for row in range(2):
        for column in range(4):
            cell = sheet[
                row * cell_height:(row + 1) * cell_height,
                column * cell_width:(column + 1) * cell_width,
            ]
            cells.append(cell)
    frames = []
    for index, cell in enumerate(register_poses(cells, species)):
        frame = key_cyan(cell)
        if not np.any(frame[:, :, 3] > 128):
            raise ValueError(f"{species}: empty pose {index}")
        frames.append(frame)
    return frames


def build(species):
    frames = read_poses(species)
    union = np.maximum.reduce([frame[:, :, 3] for frame in frames])
    bounds = cv2.boundingRect(cv2.findNonZero(union))
    fitted = [fit_size(trim(frame, bounds), FRAME_SIZE) for frame in frames]
    strip = np.concatenate(fitted, axis=1)
    path = OUTPUT_DIR / f"{species}.webp"
    if not cv2.imwrite(str(path), strip, [cv2.IMWRITE_WEBP_QUALITY, 88]):
        raise OSError(f"Cannot write {path}")
    frame_height, frame_width = fitted[0].shape[:2]
    changed = []
    for index in range(8):
        alpha = fitted[index][:, :, 3] > 128
        next_alpha = fitted[(index + 1) % 8][:, :, 3] > 128
        changed.append(float(np.mean(alpha != next_alpha)))
    print(
        f"{species}: 8 x {frame_width}x{frame_height}, "
        f"{path.stat().st_size // 1024} KB, "
        f"silhouette changes {min(changed):.3f}-{max(changed):.3f}"
    )


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("species", nargs="*")
    args = parser.parse_args()
    names = args.species or SPECIES
    for name in names:
        if name not in SPECIES:
            parser.error(f"Unknown species: {name}")
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    for name in names:
        build(name)


if __name__ == "__main__":
    main()
