import clsx from "clsx";
import Image, { type StaticImageData } from "next/image";
import type { Ref } from "react";

type FrameStackProps = {
  ref: Ref<HTMLDivElement>;
  frames: readonly StaticImageData[];
  frame: number;
  sizes: string;
  className: string;
};

export function FrameStack({ ref, frames, frame, sizes, className }: FrameStackProps) {
  return (
    <div ref={ref} className={clsx("relative w-full", className)}>
      {/* Sync decoding: Chrome on Android draws async-decoded images (the next/image default) blank until decoded, which shows as flicker when a frame swaps mid-pan. */}
      {frames.map((image, index) => (
        <Image
          key={image.src}
          src={image}
          alt=""
          loading={index === 0 ? "lazy" : "eager"}
          decoding="sync"
          sizes={sizes}
          className={clsx("absolute inset-0 h-full w-full", index !== frame && "invisible")}
        />
      ))}
    </div>
  );
}
