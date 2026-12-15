"use client";

import clsx from "clsx";
import Image, { type ImageProps } from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createChannel, prefersReducedMotion } from "@/lib/frame-player";
import { LoaderBackdrop } from "./loader-backdrop";
import { LOADER_BACKDROPS, LOADER_DECOR, LOADER_FRAMES } from "./loader-sequence";

// Reduced motion shows only the last frame, for at least this long after the navigation start.
const STILL_MIN_VISIBLE_MS = 1200;
const MAX_WAIT_MS = 6000;
const FADE_MS = 250;

// The first frame is preloaded and the rest of the first scene fetched first; later scenes load while the first ones play.
function framePriority(index: number): Pick<ImageProps, "preload" | "loading" | "fetchPriority"> {
  if (index === 0) {
    return { preload: true };
  }
  if (index <= 5) {
    return { loading: "eager", fetchPriority: "high" };
  }
  return { loading: "eager" };
}

type Phase = "loading" | "leaving" | "gone";

function isPageReload() {
  const [navigation] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  return navigation?.type === "reload";
}

export function Loader() {
  // Navigation type is fixed for this document. The server renders no loader.
  const reload = useSyncExternalStore(() => () => {}, isPageReload, () => false);

  useEffect(() => {
    if (!isPageReload()) {
      document.documentElement.dataset.ready = "true";
    }
  }, []);

  return reload ? <ReloadLoader /> : null;
}

// Covers the page after a reload with six flipbook scenes played in a row, then marks the document ready so the
// hero entrance starts on its first frame while this screen fades out. It leaves once the sequence has ended and the
// page and fonts are loaded (or MAX_WAIT_MS after the navigation start).
function ReloadLoader() {
  const [phase, setPhase] = useState<Phase>("loading");
  const [still] = useState(prefersReducedMotion);
  const [frame, setFrame] = useState(still ? LOADER_FRAMES.length - 1 : 0);

  useEffect(() => {
    let cancelled = false;
    const player = createChannel(setFrame);
    const pageLoaded =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((resolve) => window.addEventListener("load", () => resolve(), { once: true }));
    const assetsReady = Promise.all([pageLoaded, document.fonts.ready]);
    const giveUp = new Promise<void>((resolve) => window.setTimeout(resolve, Math.max(0, MAX_WAIT_MS - performance.now())));
    const pageReady = Promise.race([assetsReady, giveUp]);

    const sequenceDone = still
      ? player.wait(Math.max(0, STILL_MIN_VISIBLE_MS - performance.now()))
      : player.play(LOADER_FRAMES.map(({ ms }, index) => [index, ms] as const));
    Promise.all([pageReady, sequenceDone]).then(() => {
      if (cancelled) {
        return;
      }
      document.documentElement.dataset.ready = "true";
      setPhase("leaving");
    });
    return () => {
      cancelled = true;
      player.stop();
    };
  }, [still]);

  useEffect(() => {
    if (phase !== "leaving") {
      return;
    }
    const timer = window.setTimeout(() => setPhase("gone"), FADE_MS);
    return () => window.clearTimeout(timer);
  }, [phase]);

  // The browser restores the previous scroll position after a reload; keep the page at the top until the loader leaves.
  useEffect(() => {
    if (phase !== "loading" || window.location.hash) {
      return;
    }
    const holdTop = () => window.scrollTo(0, 0);
    holdTop();
    window.addEventListener("scroll", holdTop);
    return () => window.removeEventListener("scroll", holdTop);
  }, [phase]);

  if (phase === "gone") {
    return null;
  }

  const activeFrame = LOADER_FRAMES[frame];

  return (
    <div
      id="loader"
      role="status"
      aria-label="Cargando"
      data-scene={activeFrame.scene}
      data-frame={activeFrame.sceneFrame}
      className={clsx(
        "fixed inset-0 z-100 isolate grid place-items-center overflow-hidden transition-opacity ease-out motion-reduce:transition-none",
        phase === "leaving" && "pointer-events-none opacity-0",
      )}
      style={{ transitionDuration: `${FADE_MS}ms`, backgroundColor: activeFrame.background }}
    >
      <div aria-hidden="true" className="loader-scenery pointer-events-none absolute inset-0">
        {LOADER_BACKDROPS.filter(({ scene }) => !still || scene === activeFrame.scene).map(({ scene, ...images }, index) => (
          <LoaderBackdrop key={scene} images={images} decor={LOADER_DECOR[scene]} active={scene === activeFrame.scene} first={index === 0} />
        ))}
      </div>
      <div className="relative aspect-square w-[min(37vw,27svh,12.6rem)]">
        {LOADER_FRAMES.map(({ image }, index) => (!still || index === frame) && (
          <Image
            key={image.src}
            src={image}
            alt=""
            aria-hidden
            sizes="min(37vw, 27svh, 12.6rem)"
            {...framePriority(index)}
            className={clsx("absolute inset-0 h-full w-full", index !== frame && "invisible")}
          />
        ))}
      </div>
      <div aria-hidden="true" className="loader-grain paper-grain pointer-events-none absolute inset-0 mix-blend-soft-light" />
    </div>
  );
}
