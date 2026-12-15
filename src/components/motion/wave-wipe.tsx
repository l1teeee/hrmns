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
// Scroll lengths in small viewport heights. The water holds until the story reaches the top.
const RISE_SCREENS = 0.65;
const MARKER_SCREENS = 0.1;
export const DRAIN_SCREENS = 0.65;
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
      gsap.set(wave, { yPercent: 100 });
      let showing = false;
      gsap
        .timeline({
          defaults: { ease: "none" },
          // Follow the rendered frame even when a fast fling skips a trigger boundary.
          onUpdate() {
            sheet.toggleAttribute("data-covered", this.time() >= RISE_SCREENS);
            if (this.time() >= 1 + MARKER_SCREENS && !storyReveal.hasAttribute("data-inview")) {
              storyReveal.setAttribute("data-inview", "");
            }
            const visible = this.progress() > 0 && this.progress() < 1;
            if (visible === showing) return;
            showing = visible;
            wave.style.display = visible ? "block" : "none";
            setActive(visible);
          },
          scrollTrigger: {
            trigger: marker,
            start: 0,
            end: () => sheet.offsetHeight * (1 + DRAIN_SCREENS) + marker.offsetHeight,
            scrub: ScrollTrigger.isTouch ? true : 0.45,
          },
        })
        .fromTo(
          wave,
          { y: 0, yPercent: 100 },
          { y: 0, yPercent: 0, duration: RISE_SCREENS, ease: "sine.inOut" },
          0,
        )
        .fromTo(
          wave,
          { y: 0, yPercent: 0 },
          { y: 0, yPercent: 100, duration: DRAIN_SCREENS, ease: "sine.inOut", immediateRender: false },
          1 + MARKER_SCREENS,
        )
        .fromTo(world, { xPercent: SCENE_DRIFT_PERCENT }, { xPercent: -SCENE_DRIFT_PERCENT, duration: TOTAL_SCREENS }, 0);

      return () => {
        sheet.removeAttribute("data-covered");
        wave.style.removeProperty("display");
        setActive(false);
      };
    });
    return () => mm.revert();
  });

  return (
    <>
      <div ref={markerRef} aria-hidden="true" className="motion-reduce:hidden" style={{ height: `${MARKER_SCREENS * 100}svh` }} />
      {/* The overlay is 100lvh / (1 - foam share) tall, so with object-top cover scaling the opaque water below the foam
          fills exactly one viewport at the hold. Foam shares are measured by tools/build_water_art.py. */}
      <div
        ref={waveRef}
        aria-hidden="true"
        className="pointer-events-none hidden fixed inset-x-0 bottom-0 z-50 h-[calc(100lvh/(1-var(--foam-share)))] overflow-hidden landscape:[--foam-share:0.1977] portrait:[--foam-share:0.1441]"
      >
        {/* Scene, foam and sea life move as one piece, so the props stay planted on the sand. */}
        <div ref={worldRef} className="absolute inset-0 motion-safe:animate-wipe-sway">
          <div className="absolute inset-0 scale-[1.1]">
            {/* Opaque sea backing below the foam crest prevents transparent tile holes on high-DPR mobile GPUs. */}
            <div className="absolute inset-x-0 bottom-0 top-[calc(var(--foam-share)*100%)] bg-[linear-gradient(to_bottom,#0b4ccc_0%,#093ea9_60%,#072f86_100%)]" />
            <picture>
              <source media="(prefers-reduced-motion: reduce)" srcSet="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=" />
              <source media="(orientation: landscape)" srcSet={scene.src} />
              <Image src={scenePortrait} alt="" unoptimized fill loading="eager" className="object-cover object-top" />
            </picture>
            <WipeFoam active={active} />
          </div>
          <WipeSea active={active} />
        </div>
      </div>
    </>
  );
}
