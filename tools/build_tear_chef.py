"""Build the keyed tear transition chef frames."""

from pathlib import Path

import cv2
import numpy as np

from key_sticker import fit_size, key_cyan
from build_hero_anim import align_to, change_weight, crop_to_union, keyed_blend

SOURCE_DIR = Path("art-src/transition/chef")
OUT_DIR = Path("src/assets/transition/chef")
REST_FILE = "chef-rest.png"
# Edits of the rest drawing, in playback order after it: four toss frames, then the wink.
EDIT_FILES = ["chef-toss-1.png", "chef-toss-2.png", "chef-toss-3.png", "chef-toss-4.png", "chef-wink.png"]
# Smallest changed area kept, in source pixels: small enough for the juice drops.
MIN_CHANGE_AREA = 150
# The body must run off the bottom edge across at least this share of the image width.
MIN_BOTTOM_COVER = 0.25
MAX_SIDE = 1600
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


def drop_bottom_margin(frames):
    union = np.max(np.stack([frame[:, :, 3] for frame in frames]), axis=0)
    last_row = np.flatnonzero(np.any(union > 0, axis=1))[-1]
    return [frame[:last_row + 1] for frame in frames]


def build_chef():
    source = read(SOURCE_DIR / REST_FILE)
    cyan = (source[:, :, 0] > 180) & (source[:, :, 1] > 180) & (source[:, :, 2] < 90)
    still = cv2.erode((~cyan).astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (31, 31))).astype(bool)
    keyed_source = key_cyan(source)
    bottom_cover = (keyed_source[-1, :, 3] > 0).mean()
    print(f"bottom row cover: {bottom_cover:.0%}")
    if bottom_cover < MIN_BOTTOM_COVER:
        raise SystemExit("The chef does not run off the bottom edge")

    frames = [keyed_source]
    for file in EDIT_FILES:
        frame = read(SOURCE_DIR / file)
        if frame.shape != source.shape:
            raise SystemExit(f"Frame size differs from source: {file}")
        aligned = align_to(source, frame, still)
        weight = change_weight(source, aligned, np.ones(source.shape[:2], bool), min_area=MIN_CHANGE_AREA)
        frames.append(keyed_blend(keyed_source, key_cyan(aligned), weight))
        print(f"{file} changed pixels: {(weight > 0.5).mean():.2%}")

    cropped, union_box = crop_to_union(frames)
    cropped = drop_bottom_margin(cropped)
    print(f"union box (source px): {' '.join(map(str, union_box))}")
    sized = [fit_size(frame, MAX_SIDE) for frame in cropped]
    assert all(frame.shape == sized[0].shape for frame in sized)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for index, frame in enumerate(sized):
        write(frame, OUT_DIR / f"chef-{index}.webp")
    height, width = sized[0].shape[:2]
    print(f"frame size: {width}x{height} aspect {width / height:.4f}")


def main():
    build_chef()


if __name__ == "__main__":
    main()
