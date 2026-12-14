import clsx from "clsx";
import Image from "next/image";
import type { LoaderDecorItem, LoaderDecorMotion } from "./loader-sequence";

// Centre points (percent of the screen) and size factors of the six sprites: a ring around the bowl, clear of the plates' own corner art.
const DECOR_SLOTS = [
  { left: "24%", top: "26%", size: 1 },
  { left: "76%", top: "30%", size: 0.9 },
  { left: "16%", top: "62%", size: 1.1 },
  { left: "80%", top: "60%", size: 1 },
  { left: "40%", top: "84%", size: 0.8 },
  { left: "62%", top: "14%", size: 0.8 },
] as const;
const POP_STAGGER_MS = 40;
const MOTION_CLASS: Record<LoaderDecorMotion, string> = {
  spin: "loader-decor-spin",
  wiggle: "loader-decor-wiggle",
  float: "loader-decor-float",
  twinkle: "loader-decor-twinkle",
  swim: "loader-decor-swim",
};

type LoaderDecorProps = {
  items: readonly LoaderDecorItem[];
  first: boolean;
};

export function LoaderDecor({ items, first }: LoaderDecorProps) {
  return (
    <div aria-hidden="true" className="loader-decor absolute inset-0">
      {items.map(({ image, motion }, index) => {
        const slot = DECOR_SLOTS[index];
        return (
          <div
            key={image.src}
            className="loader-decor-item"
            style={{ left: slot.left, top: slot.top, width: `calc(var(--decor-unit) * ${slot.size})`, animationDelay: `${index * POP_STAGGER_MS}ms` }}
          >
            <Image
              src={image}
              alt=""
              sizes="180px"
              loading="eager"
              fetchPriority={first ? "high" : "auto"}
              className={clsx("block h-auto w-full", MOTION_CLASS[motion])}
            />
          </div>
        );
      })}
    </div>
  );
}
