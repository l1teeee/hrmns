"""Build the hero animation frames from generated in-between drawings.
Usage: python tools/build_hero_anim.py <output_dir>
Every generated frame is an edit of a source drawing with one small change. Only the region of that
change is taken from it and everything else comes from the source, so still parts never shimmer and
faces never change. When the chef raises the cup, a clean plate of the drawing without the arms shows
the table underneath. The chef's smoke curl is cut out by its colour into patches that join the source
smoke at its base; blinks and winks are small eye patches. Fish and sun frames are cropped to one shared
box per character, and the fish's water drops get a wider cream rim.
"""

import argparse
import sys
from pathlib import Path

import cv2
import numpy as np

from key_sticker import TRIM_PADDING, key_cyan

ANIM_DIR = "art-src/hero/anim"

CHEF_SOURCE = "art-src/hero/chef-cart-b.png"
CHEF_PLATE = "art-src/hero/anim/chef-table-plate.png"
CHEF_CANVAS = (48, 45, 968, 1341)
CHEF_LOCK_FROM_ROW = 880
CHEF_STIR_BOXES = [(140, 300, 610, 640)]
CHEF_LIFT_LOW_BOXES = [(490, 40, 840, 480), (600, 480, 840, 690), (540, 690, 665, 835)]
# Raising the cup moves the whole upper body; the table below stays, and so does the cup behind the hand.
CHEF_LIFT_UP_BOXES = [(140, 40, 880, 665)]
CHEF_BACK_CUP_BOX = (515, 635, 605, 720)
# Hat, face, ear and cigarette: always taken from the source.
CHEF_HEAD_REGION = [
    (490, 40), (880, 40), (880, 300), (785, 300), (785, 410), (708, 418),
    (700, 445), (560, 445), (525, 385), (520, 300), (490, 300),
]
CHEF_BODY_FRAMES = {
    "chef-stir-1": "stir",
    "chef-stir-2": "stir",
    "chef-stir-3": "stir",
    "chef-stir-4": "stir",
    "chef-stir-5": "stir",
    "chef-lift-1": "lift-low",
    "chef-lift-2": "lift-up",
}
# The smoke patch box; the curl fades into the source smoke between the join row and the box bottom.
CHEF_SMOKE_BOX = (770, 395, 960, 645)
CHEF_SMOKE_JOIN_TOP = 626
CHEF_SMOKE_FRAMES = ["chef-smoke-2", "chef-smoke-3"]
CHEF_EYES_BOX = (618, 326, 702, 362)
CHEF_BLINK_FRAMES = ["chef-blink-1", "chef-blink-2"]

FISH_SOURCE = "art-src/hero/fish-waves-b.png"
FISH_FRAMES = ["fish-wiggle-1", "fish-wiggle-2", "fish-wiggle-3", "fish-jump-1", "fish-jump-2", "fish-jump-3", "fish-jump-4"]
FISH_ALIGN_FROM_ROW = 1300
# Water drops are the small opaque islands around the fish; their drawn cream rim is widened to match the
# CSS sticker borders. The rim must stay within TRIM_PADDING so it is never cut by the crop.
DROP_RIM_WIDEN = 7
DROP_RIM_BGR = (199, 238, 244)
MIN_DROP_AREA = 150
MAX_DROP_SHARE = 0.05

SUN_SOURCE = "art-src/hero/sun-b.png"
# Centre and radius of the sun's face including its outline; the rays are everything outside it.
SUN_FACE = (626, 631, 279)
SUN_RAY_FRAMES = ["sun-rays-1", "sun-rays-2", "sun-rays-3"]
SUN_WINK_FRAME = "sun-wink"
SUN_WINK_BOX = (420, 410, 636, 678)

DIFF_THRESHOLD = 150
MIN_CHANGE_AREA = 800
FEATHER = 6
PLATE_DIFF_THRESHOLD = 200
MIN_ARM_AREA = 3000
ARM_MARGIN = 6
SMOKE_REACH = 16
SMOKE_DARK = 300
MIN_SMOKE_PIECE = 150
LIGHT_SUM = 450
ECC_CRITERIA = (cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 200, 1e-6)


def read(path):
    image = cv2.imread(str(path), cv2.IMREAD_COLOR)
    if image is None:
        raise FileNotFoundError(path)
    return image


def boxes_mask(shape, boxes):
    mask = np.zeros(shape[:2], dtype=bool)
    for x0, y0, x1, y1 in boxes:
        mask[y0:y1, x0:x1] = True
    return mask


def rows_from(shape, row):
    mask = np.zeros(shape[:2], dtype=bool)
    mask[row:] = True
    return mask


def polygon_mask(shape, points):
    mask = np.zeros(shape[:2], dtype=np.uint8)
    cv2.fillPoly(mask, [np.array(points, dtype=np.int32)], 1)
    return mask > 0


def disc_mask(shape, circle):
    x, y, radius = circle
    mask = np.zeros(shape[:2], dtype=np.uint8)
    cv2.circle(mask, (x, y), radius, 1, -1)
    return mask > 0


def grow(mask, radius):
    disc = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * radius + 1, 2 * radius + 1))
    return cv2.dilate(mask.astype(np.uint8), disc) > 0


def fill_holes(mask):
    contours, _ = cv2.findContours(mask.astype(np.uint8) * 255, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    filled = np.zeros(mask.shape[:2], dtype=np.uint8)
    cv2.drawContours(filled, contours, -1, 1, -1)
    return filled > 0


def widen_drop_rims(sticker):
    """Draw a flat cream rim under every small opaque island (a water drop), keeping the drawing on top."""
    alpha = sticker[:, :, 3]
    count, labels, stats, _ = cv2.connectedComponentsWithStats((alpha >= 128).astype(np.uint8), connectivity=8)
    largest = int(stats[1:, cv2.CC_STAT_AREA].max())
    drops = np.zeros(alpha.shape, dtype=bool)
    for label in range(1, count):
        area = stats[label, cv2.CC_STAT_AREA]
        if MIN_DROP_AREA <= area < MAX_DROP_SHARE * largest:
            drops |= labels == label
    distance = cv2.distanceTransform((~drops).astype(np.uint8), cv2.DIST_L2, 5)
    rim = np.clip(DROP_RIM_WIDEN + 0.5 - distance, 0, 1).astype(np.float32)
    rim[drops] = 0
    drawn = alpha.astype(np.float32) / 255
    under = rim * (1 - drawn)
    out_alpha = drawn + under
    colour = (
        sticker[:, :, :3].astype(np.float32) * drawn[..., None]
        + np.array(DROP_RIM_BGR, dtype=np.float32) * under[..., None]
    ) / np.maximum(out_alpha, 1e-6)[..., None]
    return np.dstack((np.clip(colour, 0, 255).astype(np.uint8), np.round(out_alpha * 255).astype(np.uint8)))


def align_to(reference, frame, region):
    """Shift frame onto reference with a translation estimated on the still pixels in region."""
    reference_gray = cv2.cvtColor(reference, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255
    frame_gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255
    warp = np.eye(2, 3, dtype=np.float32)
    mask = region.astype(np.uint8) * 255
    _, warp = cv2.findTransformECC(reference_gray, frame_gray, warp, cv2.MOTION_TRANSLATION, ECC_CRITERIA, mask, 5)
    height, width = reference.shape[:2]
    return cv2.warpAffine(
        frame, warp, (width, height), flags=cv2.INTER_LINEAR + cv2.WARP_INVERSE_MAP,
        borderMode=cv2.BORDER_CONSTANT, borderValue=(255, 255, 0),
    )


def change_weight(reference, frame, region, *, min_area=MIN_CHANGE_AREA):
    """Soft 0..1 weight of the pixels inside region where frame really differs from reference."""
    difference = np.abs(reference.astype(np.int32) - frame.astype(np.int32)).sum(axis=2) > DIFF_THRESHOLD
    difference = cv2.morphologyEx(difference.astype(np.uint8), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15)))
    count, labels, stats, _ = cv2.connectedComponentsWithStats(difference, 8)
    changed = np.isin(labels, [index for index in range(1, count) if stats[index][4] >= min_area])
    changed = grow(changed, FEATHER) & region
    weight = cv2.GaussianBlur(changed.astype(np.float32), (0, 0), FEATHER / 2)
    weight[~region] = 0
    return weight[:, :, None]


def keyed_blend(base, frame, weight):
    """Blend two keyed drawings in premultiplied space so a part that moves away fades to transparent."""
    base = base.astype(np.float32)
    frame = frame.astype(np.float32)
    base_alpha = base[:, :, 3:4] / 255 * (1 - weight)
    frame_alpha = frame[:, :, 3:4] / 255 * weight
    alpha = base_alpha + frame_alpha
    color = base[:, :, :3] * base_alpha + frame[:, :, :3] * frame_alpha
    color = color / np.where(alpha > 0, alpha, 1)
    return np.clip(np.dstack((color, alpha * 255)), 0, 255).astype(np.uint8)


def right_arm(source, plate):
    """The chef's right arm, hand and held cup: the right-most large region where the clean plate differs."""
    difference = np.abs(source.astype(np.int32) - plate.astype(np.int32)).sum(axis=2) > PLATE_DIFF_THRESHOLD
    difference = cv2.morphologyEx(difference.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    difference = cv2.morphologyEx(difference, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15)))
    count, labels, stats, centroids = cv2.connectedComponentsWithStats(difference, 8)
    arms = [index for index in range(1, count) if stats[index][4] >= MIN_ARM_AREA]
    arm = labels == max(arms, key=lambda index: centroids[index][0])
    return fill_holes(grow(arm, ARM_MARGIN))


def smoke_mask(image):
    """The yellow smoke curl plus the dark outline strokes that touch it, inside the smoke box."""
    box = boxes_mask(image.shape, [CHEF_SMOKE_BOX])
    blue, green, red = (image[:, :, channel].astype(np.int32) for channel in range(3))
    yellow = (red > 180) & (green > 140) & (blue < 140) & (red - blue > 90) & box
    count, labels, stats, _ = cv2.connectedComponentsWithStats(yellow.astype(np.uint8), 8)
    curl = np.isin(labels, [index for index in range(1, count) if stats[index][4] >= MIN_SMOKE_PIECE])
    dark = (blue + green + red < SMOKE_DARK) & grow(curl, SMOKE_REACH)
    count, labels = cv2.connectedComponents(dark.astype(np.uint8), connectivity=8)
    touching = np.unique(labels[dark & grow(curl, 3)])
    outline = np.isin(labels, touching[touching > 0])
    return fill_holes(grow(curl | outline, 2)) & box


def smoke_patch(image):
    """Cut the smoke curl out of a drawing; it fades out below the join row so it meets the source smoke."""
    keyed = key_cyan(image)
    rows = np.arange(image.shape[0], dtype=np.float32)
    x0, y0, x1, y1 = CHEF_SMOKE_BOX
    fade = np.clip((y1 - rows) / (y1 - CHEF_SMOKE_JOIN_TOP), 0, 1)[:, None]
    keyed[:, :, 3] = (keyed[:, :, 3].astype(np.float32) * smoke_mask(image) * fade).astype(np.uint8)
    return keyed[y0:y1, x0:x1]


def edge_fade(shape, box):
    """1 inside box, fading to 0 over FEATHER pixels at the box edge."""
    x0, y0, x1, y1 = box
    inner = np.zeros(shape[:2], dtype=np.float32)
    inner[y0 + FEATHER:y1 - FEATHER, x0 + FEATHER:x1 - FEATHER] = 1
    return cv2.GaussianBlur(inner, (0, 0), FEATHER / 2)


def eye_patch(keyed_frame, keyed_source, box):
    """Cut a box out of a keyed frame as an overlay whose edge fades out and whose skin tone matches the source."""
    x0, y0, x1, y1 = box
    piece = keyed_frame[y0:y1, x0:x1].copy()
    colour = piece[:, :, :3].astype(np.float32)
    source_colour = keyed_source[y0:y1, x0:x1, :3].astype(np.float32)
    light = colour.sum(axis=2) > LIGHT_SUM
    source_light = source_colour.sum(axis=2) > LIGHT_SUM
    shift = np.median(source_colour[source_light], axis=0) - np.median(colour[light], axis=0)
    piece[:, :, :3] = np.clip(colour + shift, 0, 255).astype(np.uint8)
    fade = edge_fade(keyed_frame.shape, box)[y0:y1, x0:x1]
    piece[:, :, 3] = (piece[:, :, 3].astype(np.float32) * fade).astype(np.uint8)
    return piece


def crop(image, box):
    x, y, width, height = box
    return image[y:y + height, x:x + width]


def crop_to_union(stickers):
    """Crop keyed frames to the box around all of them with a transparent margin; also return that box."""
    union = np.max(np.stack([sticker[:, :, 3] for sticker in stickers]), axis=0)
    x, y, width, height = cv2.boundingRect(cv2.findNonZero(union))
    padding = TRIM_PADDING
    box = (x, y, width + 2 * padding, height + 2 * padding)
    padded = [
        cv2.copyMakeBorder(sticker, padding, padding, padding, padding, cv2.BORDER_CONSTANT, value=(0, 0, 0, 0))
        for sticker in stickers
    ]
    return [crop(sticker, box) for sticker in padded], (x - padding, y - padding, box[2], box[3])


def write(image, path):
    cv2.imwrite(str(path), image, [cv2.IMWRITE_WEBP_QUALITY, 88])
    height, width = image.shape[:2]
    print(f"{path} {width}x{height}")


def build_chef(output_dir):
    source = read(CHEF_SOURCE)
    keyed_source = key_cyan(source)
    head = polygon_mask(source.shape, CHEF_HEAD_REGION)
    still_rows = rows_from(source.shape, CHEF_LOCK_FROM_ROW)

    def body(keyed):
        """Lock the cart, and remove the upper smoke so the smoke patches can play over it."""
        keyed = keyed.copy()
        keyed[CHEF_LOCK_FROM_ROW:] = keyed_source[CHEF_LOCK_FROM_ROW:]
        upper_smoke = smoke_mask(keyed[:, :, :3])
        upper_smoke[CHEF_SMOKE_JOIN_TOP:] = False
        keyed[upper_smoke, 3] = 0
        return crop(keyed, CHEF_CANVAS)

    regions = {
        "stir": boxes_mask(source.shape, CHEF_STIR_BOXES) & ~head,
        "lift-low": boxes_mask(source.shape, CHEF_LIFT_LOW_BOXES) & ~head,
        "lift-up": boxes_mask(source.shape, CHEF_LIFT_UP_BOXES) & ~boxes_mask(source.shape, [CHEF_BACK_CUP_BOX]) & ~head,
    }
    # With the arm raised, the old arm comes from the clean plate and the new arm from the generated frame.
    plate = align_to(source, read(CHEF_PLATE), still_rows)
    arm = right_arm(source, plate)
    arm_raised = source.copy()
    arm_raised[arm] = plate[arm]
    references = {"stir": source, "lift-low": source, "lift-up": arm_raised}

    write(body(keyed_source), output_dir / "chef-rest.webp")
    for name, kind in CHEF_BODY_FRAMES.items():
        frame = align_to(source, read(f"{ANIM_DIR}/{name}.png"), still_rows)
        reference = references[kind]
        weight = change_weight(reference, frame, regions[kind])
        write(body(keyed_blend(key_cyan(reference), key_cyan(frame), weight)), output_dir / f"{name}.webp")

    write(smoke_patch(source), output_dir / "chef-smoke-0.webp")
    for name in CHEF_SMOKE_FRAMES:
        frame = align_to(source, read(f"{ANIM_DIR}/{name}.png"), still_rows)
        write(smoke_patch(frame), output_dir / f"{name}.webp")

    for name in CHEF_BLINK_FRAMES:
        frame = align_to(source, read(f"{ANIM_DIR}/{name}.png"), still_rows)
        write(eye_patch(key_cyan(frame), keyed_source, CHEF_EYES_BOX), output_dir / f"{name}.webp")


def build_fish(output_dir):
    source = read(FISH_SOURCE)
    still_rows = rows_from(source.shape, FISH_ALIGN_FROM_ROW)
    frames = [source] + [align_to(source, read(f"{ANIM_DIR}/{name}.png"), still_rows) for name in FISH_FRAMES]
    cropped, box = crop_to_union([key_cyan(frame) for frame in frames])
    for name, sticker in zip(["fish-rest"] + FISH_FRAMES, cropped):
        write(widen_drop_rims(sticker), output_dir / f"{name}.webp")
    print(f"fish canvas in source pixels: x={box[0]} y={box[1]} w={box[2]} h={box[3]}")


def build_sun(output_dir):
    source = read(SUN_SOURCE)
    keyed_source = key_cyan(source)
    face = disc_mask(source.shape, SUN_FACE)
    frames = [keyed_source]
    for name in SUN_RAY_FRAMES:
        frame = align_to(source, read(f"{ANIM_DIR}/{name}.png"), face)
        frames.append(keyed_blend(keyed_source, key_cyan(frame), change_weight(source, frame, ~face)))
    cropped, box = crop_to_union(frames)
    for name, sticker in zip(["sun-rest"] + SUN_RAY_FRAMES, cropped):
        write(sticker, output_dir / f"{name}.webp")
    wink = align_to(source, read(f"{ANIM_DIR}/{SUN_WINK_FRAME}.png"), face)
    write(eye_patch(key_cyan(wink), keyed_source, SUN_WINK_BOX), output_dir / "sun-wink.webp")
    print(f"sun canvas in source pixels: x={box[0]} y={box[1]} w={box[2]} h={box[3]}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output_dir", type=Path)
    args = parser.parse_args()
    args.output_dir.mkdir(parents=True, exist_ok=True)
    build_chef(args.output_dir)
    build_fish(args.output_dir)
    build_sun(args.output_dir)
    return 0


if __name__ == "__main__":
    sys.exit(main())
