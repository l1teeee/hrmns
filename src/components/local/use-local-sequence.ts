"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Share of the pinned scroll that keeps the shutter down while the red strip above it scrolls away, so the bare wall shows before it rolls up.
const WALL_HOLD_SHARE = 0.12;
// Share of the pinned scroll spent rolling the shutter up; the rest holds the looping sequence before the next section.
const SHUTTER_SHARE = 0.28;
// The sequence starts once the shutter has rolled this far up.
const OPEN_AT = 0.6;
const OPEN_PROGRESS = WALL_HOLD_SHARE + SHUTTER_SHARE * OPEN_AT;
// Time the last storefront framing stays on screen before the sequence replays.
const LOOP_HOLD_MS = 1400;
const LAST_ANIMATION = "local-punch-in";

type LocalSequenceRefs = {
  runway: RefObject<HTMLDivElement | null>;
  stage: RefObject<HTMLDivElement | null>;
  shutter: RefObject<HTMLDivElement | null>;
};

// Removing the stage's CSS animations for one style flush makes the browser start them again from the first frame.
function rewind(stage: HTMLElement) {
  stage.setAttribute("data-rewind", "");
  void stage.offsetWidth;
  stage.removeAttribute("data-rewind");
}

export function useLocalSequence({ runway, stage, shutter }: LocalSequenceRefs) {
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const runwayElement = runway.current;
      const stageElement = stage.current;
      const shutterElement = shutter.current;
      if (!runwayElement || !stageElement || !shutterElement) {
        throw new Error("Local sequence needs its runway, stage and shutter.");
      }
      let open = false;
      let visible = false;
      let holdTimer: number | undefined;
      const syncPlayback = () => {
        stageElement.toggleAttribute("data-playing", open && visible && !document.hidden);
      };
      const cancelHold = () => window.clearTimeout(holdTimer);
      // Closing the shutter resets the sequence, so every opening starts on the first cut.
      const setOpen = (next: boolean) => {
        if (next === open) return;
        open = next;
        if (!open) {
          cancelHold();
          rewind(stageElement);
        }
        syncPlayback();
      };
      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: runwayElement,
          start: "top top",
          end: "bottom bottom",
          scrub: ScrollTrigger.isTouch ? true : 0.4,
          onUpdate: (self) => setOpen(self.progress >= OPEN_PROGRESS),
        },
      });
      timeline.fromTo(shutterElement, { yPercent: 0 }, { yPercent: -100, duration: SHUTTER_SHARE }, WALL_HOLD_SHARE);
      // Holds the open shutter for the rest of the runway.
      timeline.to({}, { duration: 1 - WALL_HOLD_SHARE - SHUTTER_SHARE });
      const trigger = timeline.scrollTrigger;
      if (!trigger) {
        throw new Error("Local sequence needs its scroll trigger.");
      }
      setOpen(trigger.progress >= OPEN_PROGRESS);

      const visibility = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        syncPlayback();
      });
      visibility.observe(stageElement);
      document.addEventListener("visibilitychange", syncPlayback);

      const replayAfterHold = (event: AnimationEvent) => {
        if (event.animationName !== LAST_ANIMATION) return;
        cancelHold();
        holdTimer = window.setTimeout(() => rewind(stageElement), LOOP_HOLD_MS);
      };
      stageElement.addEventListener("animationend", replayAfterHold);

      return () => {
        cancelHold();
        visibility.disconnect();
        document.removeEventListener("visibilitychange", syncPlayback);
        stageElement.removeEventListener("animationend", replayAfterHold);
        stageElement.removeAttribute("data-playing");
      };
    });
    return () => media.revert();
  }, { scope: stage });
}
