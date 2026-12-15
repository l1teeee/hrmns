"use client";

import { useEffect, useRef, useState } from "react";
import fish0 from "@/assets/story/layers/fish-0.webp";
import fish1 from "@/assets/story/layers/fish-1.webp";
import fish2 from "@/assets/story/layers/fish-2.webp";
import fish3 from "@/assets/story/layers/fish-3.webp";
import fish4 from "@/assets/story/layers/fish-4.webp";
import fish5 from "@/assets/story/layers/fish-5.webp";
import fish6 from "@/assets/story/layers/fish-6.webp";
import fish7 from "@/assets/story/layers/fish-7.webp";
import { createChannel, type FrameStep } from "@/lib/frame-player";
import { useFramePlayback } from "../motion/use-frame-playback";
import { FrameStack } from "./frame-stack";

const FRAMES = [fish0, fish1, fish2, fish3, fish4, fish5, fish6, fish7];
const REST = 0;
const SMILE = 4;
const GLASSES_DOWN = 5;
const WINK = 6;
const GLINT = 7;

const SWISH_STEPS: FrameStep[] = [
  [1, 130],
  [2, 130],
  [3, 170],
  [2, 130],
  [1, 130],
  [REST, 170],
];

const ACT_STEPS: FrameStep[] = [
  [SMILE, 260],
  [GLASSES_DOWN, 240],
  [WINK, 420],
  [GLASSES_DOWN, 200],
  [SMILE, 220],
  [GLINT, 200],
  [SMILE, 260],
  [REST, 180],
];

type StoryFishProps = {
  sizes: string;
};

export function StoryFish({ sizes }: StoryFishProps) {
  const stackRef = useRef<HTMLDivElement>(null);
  const { mounted, playing } = useFramePlayback(stackRef);
  const [frame, setFrame] = useState(REST);

  useEffect(() => {
    if (!playing) {
      return;
    }
    const fish = createChannel(setFrame);
    const run = async () => {
      while (!fish.isStopped()) {
        await fish.play(SWISH_STEPS);
        await fish.play(SWISH_STEPS);
        await fish.play(ACT_STEPS);
      }
    };
    run();
    return () => fish.stop();
  }, [playing]);

  return (
    <FrameStack
      ref={stackRef}
      frames={mounted ? FRAMES : [FRAMES[REST]]}
      frame={playing ? frame : REST}
      sizes={sizes}
      className="aspect-[1000/1378]"
    />
  );
}
