"""Paint a paper frame with a paper texture.
Usage: python tools/tint_paper_frame.py <frame.webp> <texture.webp> <output.webp>
"""

import argparse
import math
import sys
from pathlib import Path

import cv2
import numpy as np

WEBP_QUALITY = 90


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("frame", type=Path)
    parser.add_argument("texture", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()

    frame = cv2.imread(str(args.frame), cv2.IMREAD_UNCHANGED)
    if frame is None or frame.dtype != np.uint8 or frame.ndim != 3 or frame.shape[2] != 4:
        print(f"Expected a 4-channel uint8 image: {args.frame}", file=sys.stderr)
        return 1

    texture = cv2.imread(str(args.texture), cv2.IMREAD_COLOR)
    if texture is None:
        print(f"Could not load texture: {args.texture}", file=sys.stderr)
        return 1

    height, width = frame.shape[:2]
    texture_height, texture_width = texture.shape[:2]
    scale = max(width / texture_width, height / texture_height)
    resized_width = math.ceil(texture_width * scale)
    resized_height = math.ceil(texture_height * scale)
    texture = cv2.resize(
        texture, (resized_width, resized_height), interpolation=cv2.INTER_CUBIC
    )
    left = (resized_width - width) // 2
    top = (resized_height - height) // 2

    output = np.empty((height, width, 4), dtype=np.uint8)
    output[:, :, :3] = texture[top:top + height, left:left + width]
    output[:, :, 3] = frame[:, :, 3]

    cv2.imwrite(str(args.output), output, [cv2.IMWRITE_WEBP_QUALITY, WEBP_QUALITY])
    print(f"{args.output} {width}x{height}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
