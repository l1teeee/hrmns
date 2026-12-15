"use client";

import { useEffect, useRef, useState } from "react";
import waves0 from "@/assets/story/layers/waves-0.webp";
import waves1 from "@/assets/story/layers/waves-1.webp";
import waves2 from "@/assets/story/layers/waves-2.webp";
import waves3 from "@/assets/story/layers/waves-3.webp";
import waves4 from "@/assets/story/layers/waves-4.webp";
import waves5 from "@/assets/story/layers/waves-5.webp";
import { createChannel, type FrameStep } from "@/lib/frame-player";
import { useFramePlayback } from "../motion/use-frame-playback";
import { FrameStack } from "./frame-stack";

const FRAMES = [waves0, waves1, waves2, waves3, waves4, waves5];
const REST = 0;

const ROLL_STEPS: FrameStep[] = [
  [1, 150],
  [2, 150],
  [3, 150],
  [4, 170],
  [5, 190],
  [4, 150],
  [3, 150],
  [2, 150],
  [1, 150],
  [REST, 180],
];

type StoryWavesProps = {
  sizes: string;
};

export function StoryWaves({ sizes }: StoryWavesProps) {
  const stackRef = useRef<HTMLDivElement>(null);
  const { mounted, playing } = useFramePlayback(stackRef);
  const [frame, setFrame] = useState(REST);

  useEffect(() => {
    if (!playing) {
      return;
    }
    const waves = createChannel(setFrame);
    const run = async () => {
      while (!waves.isStopped()) {
        await waves.play(ROLL_STEPS);
      }
    };
    run();
    return () => waves.stop();
  }, [playing]);

  return (
    <FrameStack
      ref={stackRef}
      frames={mounted ? FRAMES : [FRAMES[REST]]}
      frame={playing ? frame : REST}
      sizes={sizes}
      className="aspect-[1600/444] origin-bottom motion-safe:animate-story-heave"
    />
  );
}
