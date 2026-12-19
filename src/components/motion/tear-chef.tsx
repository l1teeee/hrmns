"use client";

import clsx from "clsx";
import Image from "next/image";
import { useEffect, useState } from "react";
import rest from "@/assets/transition/chef/chef-0.webp";
import toss1 from "@/assets/transition/chef/chef-1.webp";
import toss2 from "@/assets/transition/chef/chef-2.webp";
import toss3 from "@/assets/transition/chef/chef-3.webp";
import toss4 from "@/assets/transition/chef/chef-4.webp";
import wink from "@/assets/transition/chef/chef-5.webp";
import { createChannel, randomBetween, type FrameStep } from "@/lib/frame-player";

export type TearChefMode = "rest" | "toss" | "wink";

const FRAMES = [rest, toss1, toss2, toss3, toss4, wink];
const REST = 0;
const WINK = 5;
// One toss: the pieces leave the bowl, hang at the top and fall back in.
const TOSS_STEPS: readonly FrameStep[] = [
  [1, 110],
  [2, 110],
  [3, 240],
  [4, 120],
];
const MIN_PAUSE_MS = 350;
const MAX_PAUSE_MS = 900;

type TearChefProps = {
  mode: TearChefMode;
};

// The ceviche chef of the white tear page: still, tossing the ceviche in a loop, or holding a wink with a thumbs-up.
export function TearChef({ mode }: TearChefProps) {
  const [frame, setFrame] = useState(REST);

  useEffect(() => {
    const channel = createChannel(setFrame);
    const run = async () => {
      if (mode !== "toss") {
        await channel.play([[mode === "wink" ? WINK : REST, 0]]);
        return;
      }
      while (!channel.isStopped()) {
        await channel.play([[REST, randomBetween(MIN_PAUSE_MS, MAX_PAUSE_MS)], ...TOSS_STEPS]);
      }
    };
    run();
    return () => channel.stop();
  }, [mode]);

  return (
    <div className="relative size-full">
      {FRAMES.map((image, index) => (
        <Image
          key={image.src}
          src={image}
          alt=""
          loading="eager"
          decoding="sync"
          sizes="(min-width: 64rem) 32vw, 53vw"
          className={clsx("absolute inset-0 h-full w-full", index !== frame && "invisible")}
        />
      ))}
    </div>
  );
}
