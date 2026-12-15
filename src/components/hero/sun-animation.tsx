"use client";

import clsx from "clsx";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useFramePlayback } from "../motion/use-frame-playback";
import rays1 from "@/assets/hero/anim/sun-rays-1.webp";
import rays2 from "@/assets/hero/anim/sun-rays-2.webp";
import rays3 from "@/assets/hero/anim/sun-rays-3.webp";
import rest from "@/assets/hero/anim/sun-rest.webp";
import wink from "@/assets/hero/anim/sun-wink.webp";
import { createChannel, randomBetween, type FrameStep } from "@/lib/frame-player";
import { STAGE_MEDIA } from "./stage-media";

const FRAMES = [rest, rays1, rays2, rays3];
const REST = 0;
const FLARE = 3;
// Wink patch box as percentages of the 1205x1166 sun canvas, from the frame build script.
const WINK_BOX = { left: "32.12%", top: "31.39%", width: "17.93%" };

function flickerSteps(): FrameStep[] {
  return [1, REST, 2, REST].map((frame) => [frame, randomBetween(150, 230)] as const);
}

function flareSteps(): FrameStep[] {
  return [
    [FLARE, randomBetween(350, 550)],
    [REST, 120],
  ];
}

type SunAnimationProps = {
  sizes: string;
};

export function SunAnimation({ sizes }: SunAnimationProps) {
  const [frame, setFrame] = useState(REST);
  const [winking, setWinking] = useState(false);

  const stackRef = useRef<HTMLDivElement>(null);
  const { mounted, playing } = useFramePlayback(stackRef);

  useEffect(() => {
    if (!playing) {
      return;
    }
    const rays = createChannel(setFrame);
    const eye = createChannel((open) => setWinking(open === 1));
    let nextFlareAt = performance.now() + randomBetween(2500, 5000);

    const runRays = async () => {
      while (!rays.isStopped()) {
        if (performance.now() >= nextFlareAt) {
          await rays.play(flareSteps());
          nextFlareAt = performance.now() + randomBetween(4000, 8000);
        } else {
          await rays.play(flickerSteps());
        }
      }
    };

    const runWink = async () => {
      while (!eye.isStopped()) {
        await eye.wait(randomBetween(5000, 11000));
        await eye.play([
          [1, 550],
          [0, 0],
        ]);
      }
    };

    runRays();
    runWink();
    return () => {
      rays.stop();
      eye.stop();
      setWinking(false);
    };
  }, [playing]);

  return (
    <div ref={stackRef} className="sticker-halo relative aspect-[1205/1166] w-full motion-safe:animate-hero-sun-sway">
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
      {mounted && (
        <Image
          src={wink}
          alt=""
          aria-hidden
          loading="eager"
          sizes={`${STAGE_MEDIA} 3vw, 5vw`}
          className={clsx("absolute h-auto", (!playing || !winking) && "invisible")}
          style={WINK_BOX}
        />
      )}
    </div>
  );
}
