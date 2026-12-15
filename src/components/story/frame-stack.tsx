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
      {frames.map((image, index) => (
        <Image
          key={image.src}
          src={image}
          alt=""
          loading={index === 0 ? "lazy" : "eager"}
          sizes={sizes}
          className={clsx("absolute inset-0 h-full w-full", index !== frame && "invisible")}
        />
      ))}
    </div>
  );
}
