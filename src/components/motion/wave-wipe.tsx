"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef, useState } from "react";
import scene from "@/assets/wave/scene.webp";
import scenePortrait from "@/assets/wave/scene-portrait.webp";
import { WipeFoam } from "./wipe-foam";
import { WipeSea } from "./wipe-sea";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// The scene inside the world layer is scaled 1.1, so drift plus the CSS sway (1.5% each way) never shows its edges.
const SCENE_DRIFT_PERCENT = 1.5;
// Seconds the wave takes to catch up with the scroll position; softens fast scrolling.
const SCRUB_SMOOTHING_SECONDS = 1;
// Scroll lengths in viewport heights. The water covers the hero in the first RISE_SCREENS of the first screen; the
// marker (h-[10svh]) is the short underwater hold while the story settles behind it; the drain then uncovers the story
// from the top over DRAIN_SCREENS, during the horizontal pan's lead-in.
const RISE_SCREENS = 0.65;
const MARKER_SCREENS = 0.1;
const DRAIN_SCREENS = 0.65;
const TOTAL_SCREENS = 1 + MARKER_SCREENS + DRAIN_SCREENS;

// The water scene rises over the hero, holds briefly, then drains down uncovering the story from the top.
export function WaveWipe() {
  const markerRef = useRef<HTMLDivElement>(null);
  const waveRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useGSAP(() => {
    const marker = markerRef.current;
    const wave = waveRef.current;
    const world = worldRef.current;
    const sheet = document.querySelector<HTMLElement>("[data-wipe-sheet]");
    const storyReveal = document.querySelector<HTMLElement>("[data-wipe-reveal]");
    if (!marker || !wave || !world || !sheet || !storyReveal) {
      throw new Error("WaveWipe needs its elements and the sheet and story it covers to be mounted.");
    }
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: marker,
            start: "clamp(top bottom)",
            end: () => `+=${window.innerHeight * (1 + DRAIN_SCREENS) + marker.offsetHeight}`,
            scrub: SCRUB_SMOOTHING_SECONDS,
            invalidateOnRefresh: true,
            onToggle: (self) => {
              gsap.set(wave, { visibility: self.isActive ? "visible" : "hidden" });
              setActive(self.isActive);
            },
          },
        })
        .fromTo(
          wave,
          { y: () => window.innerHeight },
          { y: () => window.innerHeight - wave.offsetHeight, duration: RISE_SCREENS, ease: "sine.inOut" },
          0,
        )
        // The sheet sits above the story until the water fills the screen, then it goes, which also lets the story show.
        .set(sheet, { visibility: "hidden" }, RISE_SCREENS)
        // The story's entrances wait for the drain, so they play while the water uncovers them (see .story-await in globals.css).
        .call(() => storyReveal.setAttribute("data-inview", ""), undefined, 1 + MARKER_SCREENS)
        .fromTo(
          wave,
          { y: () => window.innerHeight - wave.offsetHeight },
          { y: () => window.innerHeight, duration: DRAIN_SCREENS, ease: "sine.inOut", immediateRender: false },
          1 + MARKER_SCREENS,
        )
        .fromTo(world, { xPercent: SCENE_DRIFT_PERCENT }, { xPercent: -SCENE_DRIFT_PERCENT, duration: TOTAL_SCREENS }, 0);

      return () => {
        gsap.set([wave, sheet], { clearProps: "visibility" });
        setActive(false);
      };
    });
  });

  return (
    <>
      <div ref={markerRef} aria-hidden="true" className="motion-safe:h-[10svh]" />
      {/* The overlay is 100lvh / (1 - foam share) tall, so with object-top cover scaling the opaque water below the foam
          fills exactly one viewport at the hold. Foam shares are measured by tools/build_water_art.py. */}
      <div
        ref={waveRef}
        aria-hidden="true"
        className="pointer-events-none invisible fixed inset-x-0 top-0 z-50 h-[calc(100lvh/(1-var(--foam-share)))] overflow-hidden landscape:[--foam-share:0.1977] portrait:[--foam-share:0.1441]"
      >
        {/* Scene, foam and sea life move as one piece, so the props stay planted on the sand. */}
        <div ref={worldRef} className="absolute inset-0 motion-safe:animate-wipe-sway">
          <div className="absolute inset-0 scale-[1.1]">
            <Image src={scene} alt="" fill sizes="106vw" className="object-cover object-top portrait:hidden" />
            <Image src={scenePortrait} alt="" fill sizes="106vw" className="object-cover object-top landscape:hidden" />
            <WipeFoam active={active} />
          </div>
          <WipeSea active={active} />
        </div>
      </div>
    </>
  );
}
