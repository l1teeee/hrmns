"""Build the section 2 background and keyed collage layers."""

from pathlib import Path

import cv2
import numpy as np

from key_sticker import fit_size, key_cyan, trim
from build_hero_anim import align_to, change_weight, crop_to_union, keyed_blend, rows_from

GEN_DIR = Path("art-src/story/gen")
ANIM_DIR = Path("art-src/story/anim")
OUT_DIR = Path("src/assets/story")
LAYERS_DIR = OUT_DIR / "layers"
DECOR_DIR = OUT_DIR / "decor"
PLATE_BOX = (10, 10, 1733, 892)
BACKGROUND_SIZE = (1743, 902)
MOBILE_WIDTH = 1080
# Elements animated by generated frames: source file and the smallest changed area kept (small for window and bulb glows).
FRAMED_ELEMENTS = {
    "sun": ("sun.png", 800),
    "volcano": ("volcano.png", 800),
    "skyline": ("skyline.png", 60),
    "photo": ("photo.png", 60),
    "citrus": ("citrus.png", 150),
}
ELEMENT_FRAME_COUNT = 3
CLOUDS_FILE = "clouds.png"
FISH_SOURCE = "fish-b.png"
FISH_SWISH_FRAMES = ["fish-swish-1.png", "fish-swish-2.png", "fish-swish-3.png"]
FISH_ACT_FRAMES = ["fish-smile.png", "fish-glasses-down.png", "fish-wink.png", "fish-glint.png"]
FISH_STILL_ABOVE_ROW = 650
FISH_STILL_FROM_ROW = 700
WAVES_SOURCE = "waves.png"
WAVES_FRAMES = ["waves-roll-1.png", "waves-roll-2.png", "waves-roll-3.png", "waves-roll-4.png", "waves-roll-5.png"]
MAX_SIDE = 1600
# Collage texture pieces, keyed like the stickers.
DECOR = ["stamp", "ticket", "coffee-ring", "scrap-blue", "scrap-pink", "ink-splatter", "tape"]
DECOR_MAX_SIDE = 700
WEBP_QUALITY = 90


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


def build_background():
    image = read(GEN_DIR / "bg-collage.png")
    height, width = image.shape[:2]
    if (width, height) != BACKGROUND_SIZE:
        raise SystemExit(f"Background must be {BACKGROUND_SIZE[0]}x{BACKGROUND_SIZE[1]}, got {width}x{height}")
    x0, y0, x1, y1 = PLATE_BOX
    plate = image[y0:y1, x0:x1]
    write(plate, OUT_DIR / "story-bg.webp")
    write(plate[:, 0:MOBILE_WIDTH], OUT_DIR / "story-bg-mobile.webp")


def cut_sticker(bgra):
    points = cv2.findNonZero(bgra[:, :, 3])
    if points is None:
        raise SystemExit("Sticker contains no visible pixels")
    return fit_size(trim(bgra, cv2.boundingRect(points)), MAX_SIDE)


def build_decor(name):
    bgra = key_cyan(read(GEN_DIR / f"{name}.png"))
    points = cv2.findNonZero(bgra[:, :, 3])
    if points is None:
        raise SystemExit("Sticker contains no visible pixels")
    sticker = fit_size(trim(bgra, cv2.boundingRect(points)), DECOR_MAX_SIDE)
    write(sticker, DECOR_DIR / f"{name}.webp")


def build_element_frames(name, file, min_area):
    source = read(GEN_DIR / file)
    cyan = (source[:, :, 0] > 180) & (source[:, :, 1] > 180) & (source[:, :, 2] < 90)
    still = ~cyan
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (31, 31))
    eroded_still = cv2.erode(still.astype(np.uint8), kernel).astype(bool)
    keyed_source = key_cyan(source)
    frames = [keyed_source]
    for k in range(1, ELEMENT_FRAME_COUNT + 1):
        path = ANIM_DIR / f"{name}-{k}.png"
        frame = read(path)
        if frame.shape != source.shape:
            raise SystemExit(f"Frame size differs from source: {path}")
        aligned = align_to(source, frame, eroded_still)
        weight = change_weight(source, aligned, np.ones(source.shape[:2], bool), min_area=min_area)
        frames.append(keyed_blend(keyed_source, key_cyan(aligned), weight))
        print(f"{name}-{k} changed pixels: {(weight > 0.5).mean():.2%}")
    cropped, union_box = crop_to_union(frames)
    rest_box = cv2.boundingRect(cv2.findNonZero(keyed_source[:, :, 3]))
    print(f"{name} union box (source px): {' '.join(map(str, union_box))}")
    print(f"{name} rest box (source px): {' '.join(map(str, rest_box))}")
    sized = [fit_size(sticker, MAX_SIDE) for sticker in cropped]
    assert all(sticker.shape == sized[0].shape for sticker in sized)
    for index, sticker in enumerate(sized):
        write(sticker, LAYERS_DIR / f"{name}-{index}.webp")


def build_clouds():
    clouds = key_cyan(read(GEN_DIR / CLOUDS_FILE))
    coverage = (clouds[:, :, 3] > 0).sum(axis=0)
    width = clouds.shape[1]
    start, end = int(width * 0.3), int(width * 0.7)
    empty = coverage[start:end] == 0
    edges = np.diff(np.concatenate(([False], empty, [False])).astype(np.int8))
    starts = np.flatnonzero(edges == 1)
    ends = np.flatnonzero(edges == -1)
    if len(starts) == 0:
        raise SystemExit("No empty column run found between clouds")
    longest = np.argmax(ends - starts)
    cut = start + (int(starts[longest]) + int(ends[longest])) // 2
    write(cut_sticker(clouds[:, :cut]), LAYERS_DIR / "cloud-left.webp")
    write(cut_sticker(clouds[:, cut:]), LAYERS_DIR / "cloud-right.webp")


def build_fish_frames():
    source = read(GEN_DIR / FISH_SOURCE)
    still = ~rows_from(source.shape, FISH_STILL_ABOVE_ROW)
    everywhere = np.ones(source.shape[:2], dtype=bool)
    keyed_source = key_cyan(source)
    stickers = [keyed_source]
    for name in FISH_SWISH_FRAMES:
        raw = read(ANIM_DIR / name)
        if raw.shape != source.shape:
            raise SystemExit(f"Frame size differs from source: {ANIM_DIR / name}")
        frame = align_to(source, raw, still)
        stickers.append(keyed_blend(keyed_source, key_cyan(frame), change_weight(source, frame, everywhere)))
    for name in FISH_ACT_FRAMES:
        raw = read(ANIM_DIR / name)
        if raw.shape != source.shape:
            raise SystemExit(f"Frame size differs from source: {ANIM_DIR / name}")
        body = rows_from(source.shape, FISH_STILL_FROM_ROW)
        frame = align_to(source, raw, body)
        stickers.append(keyed_blend(keyed_source, key_cyan(frame), change_weight(source, frame, ~body)))
    cropped, union_box = crop_to_union(stickers)
    rest_box = cv2.boundingRect(cv2.findNonZero(keyed_source[:, :, 3]))
    print(f"fish union box (source px): {' '.join(map(str, union_box))}")
    print(f"fish rest trim box (source px): {' '.join(map(str, rest_box))}")
    for index, sticker in enumerate(cropped):
        write(sticker, LAYERS_DIR / f"fish-{index}.webp")


def build_waves_frames():
    source = read(GEN_DIR / WAVES_SOURCE)
    images = [source]
    for name in WAVES_FRAMES:
        image = read(ANIM_DIR / name)
        if image.shape != source.shape:
            raise SystemExit(f"Frame size differs from source: {ANIM_DIR / name}")
        images.append(image)
    stickers = [key_cyan(image) for image in images]
    cropped, union_box = crop_to_union(stickers)
    rest_box = cv2.boundingRect(cv2.findNonZero(stickers[0][:, :, 3]))
    print(f"waves union box (source px): {' '.join(map(str, union_box))}")
    print(f"waves rest trim box (source px): {' '.join(map(str, rest_box))}")
    for index, sticker in enumerate(cropped):
        write(fit_size(sticker, MAX_SIDE), LAYERS_DIR / f"waves-{index}.webp")


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    LAYERS_DIR.mkdir(parents=True, exist_ok=True)
    DECOR_DIR.mkdir(parents=True, exist_ok=True)
    build_background()
    for name, (file, min_area) in FRAMED_ELEMENTS.items():
        build_element_frames(name, file, min_area)
    build_clouds()
    build_fish_frames()
    build_waves_frames()
    for name in DECOR:
        build_decor(name)


if __name__ == "__main__":
    main()
