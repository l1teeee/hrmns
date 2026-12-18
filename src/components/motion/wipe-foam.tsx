"use client";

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

export function WipeFoam({ animated, active }: { animated: boolean; active: boolean }) {
  const [frame, setFrame] = useState(REST);

  // Preload only the matching orientation's frames into cache so rendering one active layer avoids stacking 10 full-screen GPU surfaces.
  useEffect(() => {
    if (!animated) return;
    const orientation = window.matchMedia("(orientation: portrait)");
    const warmFrames = () => {
      if (prefersReducedMotion()) return;
      const frames = orientation.matches ? PORTRAIT_FRAMES : LANDSCAPE_FRAMES;
      for (const image of frames.slice(1)) {
        const preload = new window.Image();
        preload.fetchPriority = "low";
        preload.src = image.src;
      }
    };
    warmFrames();
    orientation.addEventListener("change", warmFrames);
    return () => orientation.removeEventListener("change", warmFrames);
  }, [animated]);

  useEffect(() => {
    if (!animated || !active || prefersReducedMotion()) {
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
  }, [animated, active]);

  const shown = animated && active ? frame : REST;

  return (
    // The frames hold only the foam band: 401 of 1672 rows (portrait) and 301 of 941 rows (landscape).
    // Size the band from the same cover scale as the full scene so the crest stays on the scene.
    <div className="absolute inset-0 [container-type:size]">
      <div className="absolute inset-x-0 top-0 portrait:h-[calc(max(100cqh,100cqw*1672/941)*401/1672)] landscape:h-[calc(max(100cqh,100cqw*941/1672)*301/941)]">
        <picture>
          <source media="(prefers-reduced-motion: reduce)" srcSet="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=" />
          <source media="(orientation: landscape)" srcSet={LANDSCAPE_FRAMES[shown].src} />
          <Image
            src={PORTRAIT_FRAMES[shown]}
            alt=""
            fill
            unoptimized
            loading="eager"
            className="object-cover object-top"
          />
        </picture>
      </div>
    </div>
  );
}
