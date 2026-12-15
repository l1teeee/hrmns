"use client";

import clsx from "clsx";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useFramePlayback } from "../motion/use-frame-playback";
import jump1 from "@/assets/hero/anim/fish-jump-1.webp";
import jump2 from "@/assets/hero/anim/fish-jump-2.webp";
import jump3 from "@/assets/hero/anim/fish-jump-3.webp";
import jump4 from "@/assets/hero/anim/fish-jump-4.webp";
import rest from "@/assets/hero/anim/fish-rest.webp";
import wiggle1 from "@/assets/hero/anim/fish-wiggle-1.webp";
import wiggle2 from "@/assets/hero/anim/fish-wiggle-2.webp";
import wiggle3 from "@/assets/hero/anim/fish-wiggle-3.webp";
import { createChannel, randomBetween, type FrameStep } from "@/lib/frame-player";

const FRAMES = [rest, wiggle1, wiggle2, wiggle3, jump1, jump2, jump3, jump4];
const REST = 0;

function wiggleSteps(): FrameStep[] {
  return [
    [1, 150],
    [2, 150],
    [3, 150],
    [2, 150],
    [1, 150],
    [REST, randomBetween(150, 700)],
  ];
}

function jumpSteps(): FrameStep[] {
  return [
    [4, 120],
    [5, 110],
    [6, randomBetween(140, 220)],
    [7, 110],
    [REST, 0],
  ];
}

type FishAnimationProps = {
  sizes: string;
};

export function FishAnimation({ sizes }: FishAnimationProps) {
  const [frame, setFrame] = useState(REST);

  const stackRef = useRef<HTMLDivElement>(null);
  const { mounted, playing } = useFramePlayback(stackRef);

  useEffect(() => {
    if (!playing) {
      return;
    }
    const fish = createChannel(setFrame);
    let nextJumpAt = performance.now() + randomBetween(3000, 6000);

    const run = async () => {
      await fish.wait(randomBetween(200, 800));
      while (!fish.isStopped()) {
        if (performance.now() >= nextJumpAt) {
          await fish.play(jumpSteps());
          nextJumpAt = performance.now() + randomBetween(4000, 9000);
        } else {
          await fish.play(wiggleSteps());
        }
      }
    };

    run();
    return () => {
      fish.stop();
      setFrame(REST);
    };
  }, [playing]);

  return (
    <div ref={stackRef} className="relative aspect-[896/1421] w-full">
      {(mounted ? FRAMES : [FRAMES[0]]).map((image, index) => (
        <Image
          key={image.src}
          src={image}
          alt=""
          aria-hidden
          loading="eager"
          fetchPriority={index === REST ? "auto" : "low"}
          sizes={sizes}
          className={clsx("absolute inset-0 h-full w-full", index !== (playing ? frame : REST) && "invisible")}
        />
      ))}
    </div>
  );
}
