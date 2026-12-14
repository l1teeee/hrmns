"use client";

import clsx from "clsx";
import Image from "next/image";
import { useEffect, useState } from "react";
import sceneRoll0 from "@/assets/wave/scene-roll-0.webp";
import sceneRoll1 from "@/assets/wave/scene-roll-1.webp";
import sceneRoll2 from "@/assets/wave/scene-roll-2.webp";
import sceneRoll3 from "@/assets/wave/scene-roll-3.webp";
import sceneRoll4 from "@/assets/wave/scene-roll-4.webp";
import scenePortraitRoll0 from "@/assets/wave/scene-portrait-roll-0.webp";
import scenePortraitRoll1 from "@/assets/wave/scene-portrait-roll-1.webp";
import scenePortraitRoll2 from "@/assets/wave/scene-portrait-roll-2.webp";
import scenePortraitRoll3 from "@/assets/wave/scene-portrait-roll-3.webp";
import scenePortraitRoll4 from "@/assets/wave/scene-portrait-roll-4.webp";
import { createChannel, prefersReducedMotion, type FrameStep } from "@/lib/frame-player";

const LANDSCAPE_FRAMES = [sceneRoll0, sceneRoll1, sceneRoll2, sceneRoll3, sceneRoll4];
const PORTRAIT_FRAMES = [
  scenePortraitRoll0,
  scenePortraitRoll1,
  scenePortraitRoll2,
  scenePortraitRoll3,
  scenePortraitRoll4,
];
const REST = 0;

// Frames 1-4 roll the foam forward and settle it back, so the loop runs straight through without reversing.
const ROLL_STEPS: FrameStep[] = [
  [1, 170],
  [2, 170],
  [3, 180],
  [4, 180],
  [REST, 170],
];

export function WipeFoam({ active }: { active: boolean }) {
  const [frame, setFrame] = useState(REST);

  useEffect(() => {
    if (!active || prefersReducedMotion()) {
      return;
    }
    const foam = createChannel(setFrame);
    const run = async () => {
      while (!foam.isStopped()) {
        await foam.play(ROLL_STEPS);
      }
    };
    run();
    return () => foam.stop();
  }, [active]);

  const shown = active ? frame : REST;

  return (
    <>
      {LANDSCAPE_FRAMES.map((image, index) => (
        <Image
          key={image.src}
          src={image}
          alt=""
          fill
          sizes="110vw"
          className={clsx("object-cover object-top portrait:hidden", index !== shown && "invisible")}
        />
      ))}
      {PORTRAIT_FRAMES.map((image, index) => (
        <Image
          key={image.src}
          src={image}
          alt=""
          fill
          sizes="110vw"
          className={clsx("object-cover object-top landscape:hidden", index !== shown && "invisible")}
        />
      ))}
    </>
  );
}
