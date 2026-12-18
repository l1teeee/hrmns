"""Build the keyed water scenes and sprites."""

from pathlib import Path

import cv2
import numpy as np

from key_sticker import fit_size, key_cyan, trim
from build_hero_anim import align_to, change_weight, keyed_blend

GEN_DIR = Path("art-src/wave/gen")
ANIM_DIR = Path("art-src/wave/anim")
OUT_DIR = Path("src/assets/wave")
WEBP_QUALITY = 90
SPRITE_MAX_SIDE = 900
SCENES = {"scene.png": ("scene.webp", 2400), "scene-portrait.png": ("scene-portrait.webp", 1920)}
# Share of the scene height, from the top, that the foam animation may change. Rows below stay the static scene.
ROLL_BANDS = {"scene.png": ("scene-roll", 0.32), "scene-portrait.png": ("scene-portrait-roll", 0.24)}
# Rows above the band bottom where the static scene stays opaque under the frames, to hide resampling seams.
BAND_OVERLAP_ROWS = 8
# Share of the scene height, from the top, where generated pixels may replace the source: the foam and spray only.
# Kept well above the band bottom so the blend weight is zero where the frames meet the static scene.
ROLL_CHANGE_SHARES = {"scene.png": 0.27, "scene-portrait.png": 0.21}
ROLL_FRAME_COUNT = 4
# Rows used to align a generated frame to its source: still water just under the band.
ALIGN_DEPTH_SHARE = 0.15
# A row counts as fully covered when this share of its pixels is opaque.
OPAQUE_ROW_SHARE = 0.995
# An enclosed blob whose median original colour of fully keyed pixels is this close to the background is a real gap.
BACKGROUND_COLOR_DISTANCE = 60
SPRITES = {
    "coral": "coral.png", "seaweed": "seaweed.png", "fish": "fish.png",
    "turtle": "turtle.png", "jellyfish": "jellyfish.png", "seahorse": "seahorse.png",
    "starfish": "starfish.png", "crab": "crab.png", "shell": "shell.png",
    "fan-coral": "fan-coral.png", "fish-gold": "fish-gold.png",
    "octopus": "octopus.png", "angelfish": "angelfish.png", "fish-pink": "fish-pink.png",
    "kelp": "kelp.png", "sponge": "sponge.png", "anemone": "anemone.png",
    "brain-coral": "brain-coral.png", "jellyfish-orange": "jellyfish-orange.png",
    "whale": "whale.png", "manta": "manta.png", "shipwreck": "shipwreck.png",
    "chest": "chest.png", "bait-ball": "bait-ball.png", "pufferfish": "pufferfish.png",
    "eel": "eel.png",
}


def read(path):
    image = cv2.imread(str(path), cv2.IMREAD_COLOR)
    if image is None:
        raise SystemExit(f"Cannot read input image: {path}")
    return image


def write(image, path):
    if not cv2.imwrite(str(path), image, [cv2.IMWRITE_WEBP_QUALITY, WEBP_QUALITY]):
        raise SystemExit(f"Cannot write image: {path}")
    height, width = image.shape[:2]
    print(f"{path} {width}x{height}")


def opaque_top_share(bgra) -> float:
    rows = np.flatnonzero(np.mean(bgra[:, :, 3] == 255, axis=1) >= OPAQUE_ROW_SHARE)
    if len(rows) == 0:
        raise SystemExit("Scene contains no fully covered row")
    return rows[0] / bgra.shape[0]


def seal_holes(original_bgr, bgra, keep):
    """Restore transparent components that are not background."""
    transparent = bgra[:, :, 3] < 255
    count, labels, stats, _ = cv2.connectedComponentsWithStats(
        transparent.astype(np.uint8), connectivity=8
    )
    for label_id in range(1, count):
        if not keep(label_id, labels, stats):
            pixels = labels == label_id
            bgra[pixels, :3] = original_bgr[pixels]
            bgra[pixels, 3] = 255
    return bgra


def key_scene(original):
    scene = key_cyan(original)
    return seal_holes(original, scene, lambda label_id, labels, stats: stats[label_id, cv2.CC_STAT_TOP] == 0)


def build_scene(file, out_name, max_side):
    scene = fit_size(key_scene(read(GEN_DIR / file)), max_side)
    print(f"{out_name} FOAM_SHARE {opaque_top_share(scene):.4f}")
    band_rows = round(scene.shape[0] * ROLL_BANDS[file][1])
    assert round(scene.shape[0] * ROLL_CHANGE_SHARES[file]) <= band_rows - BAND_OVERLAP_ROWS
    scene[:band_rows - BAND_OVERLAP_ROWS, :, 3] = 0
    write(scene, OUT_DIR / out_name)


def build_roll_frames(source_file, out_prefix, band_share):
    source = read(GEN_DIR / source_file)
    height, width = source.shape[:2]
    band_rows = round(height * band_share)
    band_region = np.zeros((height, width), dtype=bool)
    band_region[:band_rows] = True
    align_region = np.zeros((height, width), dtype=bool)
    align_region[band_rows:band_rows + round(height * ALIGN_DEPTH_SHARE)] = True
    change_region = np.zeros((height, width), dtype=bool)
    change_region[:round(height * ROLL_CHANGE_SHARES[source_file])] = True
    keyed_source = key_scene(source)
    max_side = SCENES[source_file][1]
    scene_size = fit_size(keyed_source, max_side).shape[:2]

    def write_frame(image, index):
        image = fit_size(image, max_side)
        assert image.shape[:2] == scene_size
        # Keep only the foam band; rows below it are the static scene. WipeFoam sizes the band from the scene's cover scale.
        image = image[:round(image.shape[0] * band_share)]
        write(image, OUT_DIR / f"{out_prefix}-{index}.webp")

    write_frame(keyed_source.copy(), 0)
    for index in range(1, ROLL_FRAME_COUNT + 1):
        path = ANIM_DIR / f"{Path(source_file).stem}-roll-{index}.png"
        frame = read(path)
        if frame.shape != source.shape:
            raise SystemExit(f"Frame size differs from source: {path}")
        aligned = align_to(source, frame, align_region)
        weight = change_weight(source, aligned, change_region)
        blended = keyed_blend(keyed_source, key_scene(aligned), weight)
        print(f"{out_prefix}-{index} changed band share {np.mean(weight[:, :, 0][band_region] > 0.5):.4f}")
        write_frame(blended, index)


def build_sprite(name, file):
    original = read(GEN_DIR / file)
    sprite = key_cyan(original)
    height, width = original.shape[:2]
    border = np.concatenate((original[0], original[-1], original[:, 0], original[:, -1]))
    background = np.median(border, axis=0)

    def keep_background(label_id, labels, stats):
        """Keep border components and enclosed gaps matching the background."""
        left, top, component_width, component_height, _ = stats[label_id]
        if left == 0 or top == 0 or left + component_width == width or top + component_height == height:
            return True
        pixels = labels == label_id
        keyed_pixels = pixels & (sprite[:, :, 3] == 0)
        if not np.any(keyed_pixels):
            keyed_pixels = pixels
        median = np.median(original[keyed_pixels], axis=0)
        return np.linalg.norm(median - background) <= BACKGROUND_COLOR_DISTANCE

    sprite = seal_holes(original, sprite, keep_background)
    points = cv2.findNonZero(sprite[:, :, 3])
    if points is None:
        raise SystemExit("Sticker contains no visible pixels")
    sprite = trim(sprite, cv2.boundingRect(points))
    write(fit_size(sprite, SPRITE_MAX_SIDE), OUT_DIR / f"{name}.webp")


def main():
    files = [*SCENES, *SPRITES.values()]
    for file in files:
        if not (GEN_DIR / file).is_file():
            raise SystemExit(f"Missing input image: {GEN_DIR / file}")
    for file in ROLL_BANDS:
        for index in range(1, ROLL_FRAME_COUNT + 1):
            path = ANIM_DIR / f"{Path(file).stem}-roll-{index}.png"
            if not path.is_file():
                raise SystemExit(f"Missing input image: {path}")
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for file, (out_name, max_side) in SCENES.items():
        build_scene(file, out_name, max_side)
    for file, (out_prefix, band_share) in ROLL_BANDS.items():
        build_roll_frames(file, out_prefix, band_share)
    for name, file in SPRITES.items():
        build_sprite(name, file)


if __name__ == "__main__":
    main()
