"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef, useState } from "react";
import scene from "@/assets/wave/scene.webp";
import scenePortrait from "@/assets/wave/scene-portrait.webp";
import { WipeFoam } from "./wipe-foam";

const WipeSea = dynamic(() => import("./wipe-sea").then((module) => module.WipeSea));

gsap.registerPlugin(ScrollTrigger, useGSAP);

// The scene inside the world layer is scaled 1.1, so drift plus the CSS sway (1.5% each way) never shows its edges.
const SCENE_DRIFT_PERCENT = 1.5;
// Scroll lengths in small viewport heights. The water holds until the story reaches the top.
const RISE_SCREENS = 0.65;
const MARKER_SCREENS = 0.1;
export const DRAIN_SCREENS = 0.65;
const TOTAL_SCREENS = 1 + MARKER_SCREENS + DRAIN_SCREENS;
// Hide the hero halfway through the hold, when the opaque water is surely on screen and painted.
const COVER_AT = RISE_SCREENS + (1 + MARKER_SCREENS - RISE_SCREENS) / 2;
const DESKTOP = "(min-width: 64rem) and (pointer: fine)";

// The water scene rises over the hero, holds briefly, then drains down uncovering the story from the top.
export function WaveWipe() {
  const markerRef = useRef<HTMLDivElement>(null);
  const waveRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const [detailed, setDetailed] = useState(false);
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
    mm.add({ motion: "(prefers-reduced-motion: no-preference)", desktop: DESKTOP }, ({ conditions }) => {
      if (!conditions?.motion) return;
      const desktop = conditions.desktop;
      setDetailed(desktop);
      const trigger = {
        trigger: marker,
        start: 0,
        end: () => sheet.offsetHeight * (1 + DRAIN_SCREENS) + marker.offsetHeight,
      };
      const syncPanels = (time: number) => {
        sheet.toggleAttribute("data-covered", time >= COVER_AT);
        if (time >= 1 + MARKER_SCREENS) storyReveal.toggleAttribute("data-inview", true);
        if (!desktop) sheet.toggleAttribute("data-wiping", time > 0 && time < TOTAL_SCREENS);
      };

      // Keep the static mobile artwork mounted for reverse swipes. Where supported,
      // the browser moves it with the scroll, independently of the JS frame rate.
      if (!desktop) {
        wave.style.display = "block";
        // Decode the phone water art up front, so the first swipe only has to rasterize it.
        void Promise.all(Array.from(wave.querySelectorAll("img"), (image) => image.decode()));
      }
      if (!desktop && CSS.supports("animation-timeline: scroll(root)") && CSS.supports("animation-range: 0px 1svh")) {
        wave.classList.add("wave-scroll");
        const sync = (self: ScrollTrigger) => syncPanels(self.progress * TOTAL_SCREENS);
        ScrollTrigger.create({ ...trigger, onUpdate: sync, onRefresh: sync });
      } else {
        let showing = false;
        const timeline = gsap.timeline({
          scrollTrigger: { ...trigger, scrub: desktop && !ScrollTrigger.isTouch ? 0.45 : true },
          onUpdate() {
            syncPanels(this.time());
            if (!desktop) return;
            const visible = this.progress() > 0 && this.progress() < 1;
            if (visible === showing) return;
            showing = visible;
            wave.style.display = visible ? "block" : "none";
            setActive(visible);
          },
        });
        timeline.fromTo(wave, { yPercent: 100 }, { yPercent: 0, duration: RISE_SCREENS, ease: "sine.inOut" }, 0)
          .to(wave, { yPercent: 100, duration: DRAIN_SCREENS, ease: "sine.inOut" }, 1 + MARKER_SCREENS);
        if (desktop) {
          timeline.fromTo(world, { xPercent: SCENE_DRIFT_PERCENT }, {
            xPercent: -SCENE_DRIFT_PERCENT, duration: TOTAL_SCREENS, ease: "none",
          }, 0);
        }
      }

      return () => {
        sheet.removeAttribute("data-covered");
        sheet.removeAttribute("data-wiping");
        wave.classList.remove("wave-scroll");
        wave.style.removeProperty("display");
        setDetailed(false);
        setActive(false);
      };
    });
    return () => mm.revert();
  });

  return (
    <>
      <div ref={markerRef} aria-hidden="true" className="motion-reduce:hidden" style={{ height: `${MARKER_SCREENS * 100}svh` }} />
      {/* Anchor the opaque water at the top and extend it to 100lvh even while
          Chrome's bottom toolbar moves. Foam shares come from tools/build_water_art.py. */}
      <div
        ref={waveRef}
        aria-hidden="true"
        style={{ animationRangeEnd: `${TOTAL_SCREENS * 100}svh` }}
        className="pointer-events-none hidden fixed inset-x-0 top-[calc(100lvh-var(--wave-h))] z-50 h-(--wave-h) overflow-hidden [--wave-h:calc(100lvh/(1-var(--foam-share)))] landscape:[--foam-share:0.1977] portrait:[--foam-share:0.1441]"
      >
        {/* Scene, foam and sea life move as one piece, so the props stay planted on the sand. */}
        <div ref={worldRef} className={detailed ? "absolute inset-0 animate-wipe-sway" : "absolute inset-0"}>
          <div className={detailed ? "absolute inset-0 scale-[1.1]" : "absolute inset-0"}>
            {/* Opaque sea backing below the foam crest prevents transparent tile holes on high-DPR mobile GPUs. */}
            <div className="absolute inset-x-0 bottom-0 top-[calc(var(--foam-share)*100%)] bg-[linear-gradient(to_bottom,#0b4ccc_0%,#093ea9_60%,#072f86_100%)]" />
            <picture>
              <source media="(prefers-reduced-motion: reduce)" srcSet="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=" />
              <source media="(orientation: landscape)" srcSet={scene.src} />
              <Image src={scenePortrait} alt="" unoptimized fill loading="eager" className="object-cover object-top" />
            </picture>
            <WipeFoam animated={detailed} active={active} />
          </div>
          {detailed && <WipeSea active={active} />}
        </div>
      </div>
    </>
  );
}
