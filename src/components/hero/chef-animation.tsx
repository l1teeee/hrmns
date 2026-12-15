"use client";

import clsx from "clsx";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useFramePlayback } from "../motion/use-frame-playback";
import blink1 from "@/assets/hero/anim/chef-blink-1.webp";
import blink2 from "@/assets/hero/anim/chef-blink-2.webp";
import lift1 from "@/assets/hero/anim/chef-lift-1.webp";
import lift2 from "@/assets/hero/anim/chef-lift-2.webp";
import rest from "@/assets/hero/anim/chef-rest.webp";
import smoke0 from "@/assets/hero/anim/chef-smoke-0.webp";
import smoke2 from "@/assets/hero/anim/chef-smoke-2.webp";
import smoke3 from "@/assets/hero/anim/chef-smoke-3.webp";
import stir1 from "@/assets/hero/anim/chef-stir-1.webp";
import stir2 from "@/assets/hero/anim/chef-stir-2.webp";
import stir3 from "@/assets/hero/anim/chef-stir-3.webp";
import stir4 from "@/assets/hero/anim/chef-stir-4.webp";
import stir5 from "@/assets/hero/anim/chef-stir-5.webp";
import { createChannel, randomBetween, type FrameStep } from "@/lib/frame-player";
import { STAGE_MEDIA } from "./stage-media";

const BODY_FRAMES = [rest, stir1, stir2, stir3, stir4, stir5, lift1, lift2];
const REST = 0;
const LIFT_LOW = 6;
const LIFT_UP = 7;
const SMOKE_FRAMES = [smoke0, smoke2, smoke3];
const BLINK_FRAMES = [blink1, blink2];
const HIDDEN = -1;
// Overlay boxes as percentages of the 968x1341 body canvas, from the frame build script.
const SMOKE_BOX = { left: "74.59%", top: "26.10%", width: "19.63%" };
const EYES_BOX = { left: "58.88%", top: "20.95%", width: "8.68%" };
const STEP_MS = 140;
const MIN_MS_BETWEEN_LIFTS = 9000;

function stirSteps(): FrameStep[] {
  const circles = Math.ceil(randomBetween(0, 3));
  const circle: FrameStep[] = [1, 2, 3, 4, 5, 0].map((frame) => [frame, STEP_MS] as const);
  return Array.from({ length: circles }, () => circle).flat();
}

function liftSteps(): FrameStep[] {
  return [
    [LIFT_LOW, 170],
    [LIFT_UP, randomBetween(1100, 1700)],
    [LIFT_LOW, 170],
    [REST, 0],
  ];
}

function smokeSteps(): FrameStep[] {
  return [1, 2, 1, 0].map((frame) => [frame, randomBetween(200, 300)] as const);
}

type ChefAnimationProps = {
  alt: string;
  sizes: string;
};

export function ChefAnimation({ alt, sizes }: ChefAnimationProps) {
  const [bodyFrame, setBodyFrame] = useState(REST);
  const [smokeFrame, setSmokeFrame] = useState(0);
  const [blinkFrame, setBlinkFrame] = useState(HIDDEN);

  const stackRef = useRef<HTMLDivElement>(null);
  const { mounted, playing } = useFramePlayback(stackRef);

  useEffect(() => {
    if (!playing) {
      return;
    }
    const body = createChannel(setBodyFrame);
    const smoke = createChannel(setSmokeFrame);
    const blink = createChannel(setBlinkFrame);
    let lastLiftAt = 0;

    const runBody = async () => {
      while (!body.isStopped()) {
        await body.wait(randomBetween(700, 2600));
        if (performance.now() - lastLiftAt > MIN_MS_BETWEEN_LIFTS && Math.random() < 0.35) {
          lastLiftAt = performance.now();
          await body.play(liftSteps());
        } else {
          await body.play(stirSteps());
        }
      }
    };

    const runSmoke = async () => {
      await smoke.wait(randomBetween(0, 300));
      while (!smoke.isStopped()) {
        await smoke.play(smokeSteps());
      }
    };

    // The head is the same drawing in every body frame, so the eye patches line up at any time.
    const runBlink = async () => {
      while (!blink.isStopped()) {
        await blink.wait(randomBetween(2200, 5500));
        await blink.play([
          [0, 60],
          [1, 90],
          [0, 60],
          [HIDDEN, 0],
        ]);
      }
    };

    runBody();
    runSmoke();
    runBlink();
    return () => {
      body.stop();
      smoke.stop();
      blink.stop();
      setBlinkFrame(HIDDEN);
      setBodyFrame(REST);
    };
  }, [playing]);

  return (
    <div ref={stackRef} className="relative aspect-[968/1341] w-full">
      {(mounted ? BODY_FRAMES : [BODY_FRAMES[0]]).map((frame, index) => (
        <Image
          key={frame.src}
          src={frame}
          alt={index === REST ? alt : ""}
          aria-hidden={index === REST ? undefined : true}
          loading="eager"
          fetchPriority={index === REST ? "high" : "low"}
          sizes={sizes}
          className={clsx("absolute inset-0 h-full w-full", index !== (playing ? bodyFrame : REST) && "invisible")}
        />
      ))}
      {(mounted ? SMOKE_FRAMES : [SMOKE_FRAMES[0]]).map((frame, index) => (
        <Image
          key={frame.src}
          src={frame}
          alt=""
          aria-hidden
          loading="eager"
          sizes={`${STAGE_MEDIA} 8vw, 12vw`}
          className={clsx("absolute h-auto", index !== (playing ? smokeFrame : 0) && "invisible")}
          style={SMOKE_BOX}
        />
      ))}
      {(mounted ? BLINK_FRAMES : []).map((frame, index) => (
        <Image
          key={frame.src}
          src={frame}
          alt=""
          aria-hidden
          loading="eager"
          sizes={`${STAGE_MEDIA} 4vw, 6vw`}
          className={clsx("absolute h-auto", index !== (playing ? blinkFrame : HIDDEN) && "invisible")}
          style={EYES_BOX}
        />
      ))}
    </div>
  );
}
