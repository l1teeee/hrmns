"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image, { getImageProps, type StaticImageData } from "next/image";
import { Children, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { preload } from "react-dom";
import wall from "@/assets/hero/paper.webp";
import decorStar from "@/assets/loader/decor/collage-2.webp";
import decorShrimpCoral from "@/assets/loader/decor/collage-4.webp";
import decorWave from "@/assets/loader/decor/collage-6.webp";
import decorShrimpPink from "@/assets/loader/decor/ola-1.webp";
import decorOnionRing from "@/assets/loader/decor/ola-3.webp";
import decorTomato from "@/assets/loader/decor/ola-4.webp";
import decorSparkle from "@/assets/loader/decor/tinta-5.webp";
import cilantro from "@/assets/story/layers/transition-cilantro.webp";
import onion from "@/assets/story/layers/transition-onion.webp";
import paperWhite from "@/assets/transition/paper-white.webp";
import tearEdge from "@/assets/transition/tear-edge.webp";
import tearMask from "@/assets/transition/tear-mask.webp";
import { TearChef, type TearChefMode } from "./tear-chef";
import { DRAIN_SCREENS } from "./wave-wipe";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const PAN_MEDIA = "(prefers-reduced-motion: no-preference)";
const WALL_SIZES = "calc(100vw + 75vh)";
const TEAR_EDGE_SIZES = "75vh";
const PAPER_WHITE_SIZES = "calc(100vw + 21vh)";
// Leave a short stretch at either end to read each poster and land on its anchor.
const STORY_HOLD = 0.3;
const MENU_HOLD = 0.35;
// Scroll distance per pixel of camera travel.
const PAN_SCROLL_PER_PX = 1.1;
// Lengths below are in flap widths: the width of the tear art drawn at stage height.
// The camera travels one stage width plus this much, so the top of the tear has left the screen when the menu lands.
const PAN_PAST_STAGE = 0.27;
// The tear runs ahead of the camera (out vs inOut), which keeps the white page open between the tear and the menu.
const TEAR_EASE = gsap.parseEase("power1.out");
const CAMERA_EASE = gsap.parseEase("power1.inOut");
// Share of the camera move the story content follows, so the page being ripped still drifts a little instead of standing dead still.
const STORY_DRIFT = 0.2;
// Timeline moments (0..1): the chef rises from below while the tear uncovers him, tosses while the page opens and winks as the menu comes in.
const CHEF_RISE_AT = 0.06;
const CHEF_RISE_DURATION = 0.24;
const CHEF_TOSS_FROM = 0.04;
const CHEF_WINK_FROM = 0.48;

function chefModeAt(progress: number): TearChefMode {
  if (progress < CHEF_TOSS_FROM) {
    return "rest";
  }
  return progress < CHEF_WINK_FROM ? "toss" : "wink";
}

const TRACK_VARS = {
  "--flap-w": `calc(100svh * ${tearEdge.width / tearEdge.height})`,
  "--sheet-w": "calc(100% + var(--flap-w))",
  "--apron-w": `calc(100% + var(--flap-w) * ${PAN_PAST_STAGE})`,
  "--sheet-mask": `linear-gradient(#000 0 0), url(${tearMask.src})`,
  "--sheet-mask-size": "calc(100% - var(--flap-w) + 1px) 100%, var(--flap-w) 100%",
  "--tear-mask": `url(${tearMask.src})`,
  // Use the same stable height as the paper when mobile toolbars slide in and out.
  "--chef-w": "calc(min(58lvh, 61vw) * 1032 / 1194)",
  "--chef-right": "5.5lvh",
} as CSSProperties;

type DecorMotion = "float" | "wiggle" | "spin" | "pulse";

// Pieces on the white page: centre at `right` from the menu's left edge and `top` of the stage height, width in lvh; the three lowest sit just left of the chef.
// `spin` is the rotation they drift through with the scroll; `motion` is their own loop.
const APRON_DECOR = [
  { image: decorStar, right: "6vw", top: "10%", width: "8lvh", spin: 20, motion: "pulse" },
  { image: decorTomato, right: "17vw", top: "16%", width: "10lvh", spin: 30, motion: "spin" },
  { image: decorSparkle, right: "24vw", top: "8%", width: "6lvh", spin: -15, motion: "pulse" },
  { image: decorWave, right: "9vw", top: "29%", width: "13lvh", spin: -10, motion: "float" },
  { image: decorShrimpPink, right: "24vw", top: "28%", width: "11lvh", spin: 18, motion: "wiggle" },
  { image: cilantro, right: "31vw", top: "30%", width: "10lvh", spin: -18, motion: "wiggle" },
  { image: decorOnionRing, right: "calc(var(--chef-right) + var(--chef-w) + 6lvh)", top: "56%", width: "9lvh", spin: 25, motion: "spin" },
  { image: decorShrimpCoral, right: "calc(var(--chef-right) + var(--chef-w) + 13lvh)", top: "75%", width: "11lvh", spin: 22, motion: "wiggle" },
  { image: onion, right: "calc(var(--chef-right) + var(--chef-w) + 22lvh)", top: "88%", width: "8lvh", spin: 30, motion: "wiggle" },
] as const satisfies readonly { image: StaticImageData; right: string; top: string; width: string; spin: number; motion: DecorMotion }[];

// Seconds between the start of one piece's loop and the next, so they never move in step.
const IDLE_STAGGER_S = 0.15;

// Each piece's own loop, on its inner wrapper so it adds to the scroll drift on the outer one.
const IDLE_LOOPS: Record<DecorMotion, (target: Element, delay: number) => gsap.core.Tween> = {
  float: (target, delay) => gsap.to(target, { yPercent: -12, duration: 1.2, ease: "sine.inOut", yoyo: true, repeat: -1, delay }),
  wiggle: (target, delay) => gsap.fromTo(target, { rotation: -9 }, { rotation: 9, duration: 0.7, ease: "sine.inOut", yoyo: true, repeat: -1, delay }),
  spin: (target, delay) => gsap.to(target, { rotation: 360, duration: 10, ease: "none", repeat: -1, delay }),
  pulse: (target, delay) => gsap.fromTo(target, { scale: 0.88 }, { scale: 1.1, duration: 0.8, ease: "sine.inOut", yoyo: true, repeat: -1, delay }),
};

type HorizontalPanProps = {
  children: ReactNode;
};

// Rips the story page diagonally, then pans right to the menu. Reduced motion keeps the sections in normal flow.
export function HorizontalPan({ children }: HorizontalPanProps) {
  const [story, menu] = Children.toArray(children);
  const root = useRef<HTMLDivElement>(null);
  const runway = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const rip = useRef<HTMLDivElement>(null);
  const sheetContent = useRef<HTMLDivElement>(null);
  const apron = useRef<HTMLDivElement>(null);
  const storyPanel = useRef<HTMLDivElement>(null);
  const menuPanel = useRef<HTMLDivElement>(null);
  const [chefMode, setChefMode] = useState<TearChefMode>("rest");
  const [nearby, setNearby] = useState(false);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(PAN_MEDIA, () => {
        const runwayElement = runway.current;
        const stageElement = stage.current;
        const trackElement = track.current;
        const ripElement = rip.current;
        const sheetContentElement = sheetContent.current;
        const sheet = document.querySelector<HTMLElement>("[data-wipe-sheet]");
        const apronElement = apron.current;
        const storyElement = storyPanel.current;
        const menuElement = menuPanel.current;
        if (!runwayElement || !stageElement || !trackElement || !ripElement || !sheetContentElement || !sheet || !apronElement || !storyElement || !menuElement) {
          throw new Error("HorizontalPan needs its stage, panels and tear artwork.");
        }
        const chefElement = apronElement.querySelector<HTMLElement>("[data-tear-chef]");
        if (!chefElement) {
          throw new Error("HorizontalPan needs the chef on the white page.");
        }
        // Measure the actual fractional CSS widths only on resize, never between transform writes.
        let screenHeight: number;
        let screenWidth: number;
        let runwayTop: number;
        let panDistance: number;
        let tearTravel: number;
        const leadIn = () => screenHeight * (DRAIN_SCREENS + STORY_HOLD);
        const panSpan = () => panDistance * PAN_SCROLL_PER_PX;
        const sizeRunway = () => {
          screenHeight = sheet.offsetHeight;
          screenWidth = stageElement.clientWidth;
          runwayTop = runwayElement.getBoundingClientRect().top + window.scrollY;
          panDistance = apronElement.getBoundingClientRect().width;
          tearTravel = ripElement.getBoundingClientRect().width;
          const scrollSpan = leadIn() + panSpan() + screenHeight * MENU_HOLD;
          // The sticky paper and its runway must cover the largest viewport even
          // while the browser hasn't updated dynamic viewport units mid-swipe.
          runwayElement.style.height = `calc(var(--poster-h) + ${scrollSpan}px)`;
        };
        sizeRunway();
        const setTrackX = gsap.quickSetter(trackElement, "x", "px");
        const setRipX = gsap.quickSetter(ripElement, "x", "px");
        const setSheetContentX = gsap.quickSetter(sheetContentElement, "x", "px");
        const progress = { value: 0 };
        const idleLoops: gsap.core.Tween[] = [];
        let moving = false;
        let shownChefMode: TearChefMode = "rest";
        // Camera, tear and story content are derived from one progress value: the rip group sits where the tear should be on screen,
        // and the story content cancels the rip group's motion except for a small drift with the camera.
        const render = () => {
          const trackX = -panDistance * CAMERA_EASE(progress.value);
          const tearX = -tearTravel * TEAR_EASE(progress.value);
          setTrackX(trackX);
          setRipX(tearX - trackX);
          setSheetContentX(-tearX + trackX * STORY_DRIFT);
          const inTransition = progress.value > 0 && progress.value < 1;
          if (moving !== inTransition) {
            moving = inTransition;
            for (const loop of idleLoops) loop.paused(!moving);
          }
          const nextChefMode = chefModeAt(progress.value);
          if (nextChefMode !== shownChefMode) {
            shownChefMode = nextChefMode;
            setChefMode(nextChefMode);
          }
        };
        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: runwayElement,
            start: () => `top+=${Math.round(leadIn())} top`,
            end: () => `+=${Math.round(panSpan())}`,
            scrub: ScrollTrigger.isTouch ? true : 0.4,
          },
        });
        timeline.fromTo(progress, { value: 0 }, { value: 1, duration: 1, onUpdate: render }, 0);

        apronElement.querySelectorAll<HTMLElement>("[data-tear-garnish]").forEach((piece, index) => {
          const { spin, motion } = APRON_DECOR[index];
          timeline.fromTo(
            piece,
            { xPercent: 20, yPercent: 50, rotation: spin * 0.3 },
            { xPercent: -40, yPercent: -50, rotation: spin * 1.5, duration: 1 },
            0,
          );
          const loop = piece.firstElementChild;
          if (!loop) {
            throw new Error("HorizontalPan decor needs its inner loop wrapper.");
          }
          idleLoops.push(IDLE_LOOPS[motion](loop, index * IDLE_STAGGER_S).paused(!moving));
        });
        timeline.fromTo(
          chefElement,
          { yPercent: 30, rotation: -6 },
          { yPercent: 0, rotation: 0, duration: CHEF_RISE_DURATION, ease: "back.out(1.4)" },
          CHEF_RISE_AT,
        );

        // Place the layers for the current scroll position before the first update (also after a refresh on resize).
        render();
        ScrollTrigger.addEventListener("refresh", render);
        // Android adjusts scrollY before sending resize and GSAP can refresh before
        // ResizeObserver runs. Keep the last position in the previous coordinate system.
        let lastY = window.scrollY;
        const rememberScroll = () => {
          if (window.innerWidth === screenWidth) lastY = window.scrollY;
        };
        window.addEventListener("scroll", rememberScroll, { passive: true });
        const resize = new ResizeObserver(() => {
          if (sheet.offsetHeight === screenHeight && stageElement.clientWidth === screenWidth) return;
          const start = runwayTop + leadIn();
          const end = start + panSpan();
          const y = lastY;
          const onStory = y >= start - screenHeight * STORY_HOLD && y <= start;
          const onMenu = y >= end && y <= end + screenHeight * MENU_HOLD;
          sizeRunway();
          ScrollTrigger.refresh();
          // Keep the same poster or point in the tear on rotation.
          if (onMenu || onStory) {
            scrollToPanelOf(onMenu ? menuElement : storyElement, "instant");
          } else if (y > start && y < end) {
            const ratio = (y - start) / (end - start);
            window.scrollTo({ top: runwayTop + leadIn() + ratio * panSpan(), behavior: "instant" });
          }
          lastY = window.scrollY;
        });
        resize.observe(sheet);

        const visibility = new IntersectionObserver((entries) => {
          for (const entry of entries) {
            entry.target.toggleAttribute("data-motion-paused", !entry.isIntersecting);
          }
        });
        visibility.observe(ripElement);
        visibility.observe(menuElement);

        // While the loader covers the page, fetch the tear art and start every lazy image in the track: inside the clipped stage, lazy images only load once on screen, too late for a fast swipe. Window load, and so the loader, waits for them. The tear art mounts while the water fully covers the screen, so its decode and raster never compete with the rising wave.
        const warmPanArt = () => {
          const art: [StaticImageData, string][] = [[wall, WALL_SIZES], [tearEdge, TEAR_EDGE_SIZES], [paperWhite, PAPER_WHITE_SIZES]];
          for (const [image, sizes] of art) {
            const { props } = getImageProps({ src: image, alt: "", fill: true, sizes });
            preload(props.src, { as: "image", imageSrcSet: props.srcSet, imageSizes: props.sizes, fetchPriority: "low" });
          }
          for (const image of trackElement.querySelectorAll("img")) {
            image.loading = "eager";
          }
        };
        warmPanArt();
        const mountArtWhenCovered = () => {
          if (!sheet.hasAttribute("data-covered")) return;
          setNearby(true);
          covered.disconnect();
        };
        const covered = new MutationObserver(mountArtWhenCovered);
        covered.observe(sheet, { attributes: true, attributeFilter: ["data-covered"] });
        mountArtWhenCovered();

        // Anchors and keyboard focus scroll to the position where their panel is fully visible.
        const scrollToPanelOf = (element: Element, behavior: ScrollBehavior) => {
          if (element.id === "inicio") {
            window.scrollTo({ top: 0, behavior });
            return true;
          }
          const inMenu = menuElement.contains(element);
          if (!inMenu && !storyElement.contains(element)) return false;
          const top = inMenu
            ? runwayTop + leadIn() + panSpan() + screenHeight * MENU_HOLD / 2
            : runwayTop + leadIn() - screenHeight * STORY_HOLD / 2;
          window.scrollTo({ top, behavior });
          return true;
        };
        const onClick = (event: MouseEvent) => {
          if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          if (!(event.target instanceof Element)) return;
          const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
          if (!link) return;
          const target = document.getElementById(link.hash.slice(1));
          if (!target) return;
          if (!scrollToPanelOf(target, "smooth")) {
            if (!link.closest("#site-menu-panel")) return;
            target.scrollIntoView({ behavior: "smooth" });
          }
          event.preventDefault();
          if (window.location.hash !== link.hash) {
            window.history.pushState(null, "", link.hash);
          }
        };
        const onFocusIn = (event: FocusEvent) => {
          if (event.target instanceof Element) scrollToPanelOf(event.target, "auto");
        };

        document.addEventListener("click", onClick);
        trackElement.addEventListener("focusin", onFocusIn);
        const followHash = () => {
          const target = document.getElementById(window.location.hash.slice(1));
          if (target) scrollToPanelOf(target, "instant");
        };
        window.addEventListener("hashchange", followHash);
        const initialScroll = requestAnimationFrame(followHash);
        return () => {
          cancelAnimationFrame(initialScroll);
          resize.disconnect();
          window.removeEventListener("scroll", rememberScroll);
          covered.disconnect();
          visibility.disconnect();
          ripElement.removeAttribute("data-motion-paused");
          menuElement.removeAttribute("data-motion-paused");
          window.removeEventListener("hashchange", followHash);
          // quickSetter transforms are not tracked by matchMedia.
          gsap.set([trackElement, ripElement, sheetContentElement], { clearProps: "transform" });
          runwayElement.style.height = "";
          ScrollTrigger.removeEventListener("refresh", render);
          document.removeEventListener("click", onClick);
          trackElement.removeEventListener("focusin", onFocusIn);
          setChefMode("rest");
        };
      });
      media.add("(prefers-reduced-motion: reduce)", () => {
        const target = document.getElementById(window.location.hash.slice(1));
        if (!target || !root.current?.contains(target)) return;
        const initialScroll = requestAnimationFrame(() => target.scrollIntoView({ behavior: "instant" }));
        return () => cancelAnimationFrame(initialScroll);
      });
      return () => media.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative z-1">
      <div ref={runway} className="relative motion-safe:[--poster-h:100lvh]">
        <div ref={stage} className="relative isolate motion-safe:sticky motion-safe:top-0 motion-safe:h-(--poster-h) motion-safe:overflow-clip motion-safe:bg-paper">
          <div ref={track} className="relative motion-safe:h-full motion-safe:will-change-transform" style={TRACK_VARS}>
            <div ref={rip} className="relative motion-safe:absolute motion-safe:inset-y-0 motion-safe:left-0 motion-safe:z-10 motion-safe:w-(--sheet-w) motion-safe:will-change-transform">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 hidden w-(--flap-w) translate-x-[1.6lvh] translate-y-[0.6lvh] opacity-50 [background-image:radial-gradient(circle,var(--color-ink)_0_34%,transparent_40%)] [background-size:5px_5px] [mask-image:var(--tear-mask)] [mask-repeat:no-repeat] [mask-size:100%_100%] motion-safe:block"
              />
              <div className="relative motion-safe:absolute motion-safe:inset-0 motion-safe:overflow-clip motion-safe:[mask-image:var(--sheet-mask)] motion-safe:[mask-position:0_0,100%_0] motion-safe:[mask-repeat:no-repeat] motion-safe:[mask-size:var(--sheet-mask-size)]">
                <div ref={sheetContent} className="relative motion-safe:absolute motion-safe:inset-0 motion-safe:will-change-transform">
                  {/* Every image in the pan uses sync decoding: Chrome on Android draws async-decoded images (the next/image default) blank until decoded while the pan moves. */}
                  {nearby && <Image src={wall} alt="" fill sizes={WALL_SIZES} className="hidden object-cover motion-safe:block" loading="eager" decoding="sync" />}
                  <div ref={storyPanel} className="motion-safe:absolute motion-safe:inset-y-0 motion-safe:left-0 motion-safe:right-(--flap-w) motion-safe:grid">
                    {story}
                  </div>
                </div>
              </div>
              <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-(--flap-w) motion-safe:block">
                {nearby && <Image src={tearEdge} alt="" fill sizes={TEAR_EDGE_SIZES} className="object-fill" loading="eager" decoding="sync" />}
              </div>
            </div>
            <div ref={apron} aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-0 hidden w-(--apron-w) overflow-clip motion-safe:block">
              {nearby && <Image src={paperWhite} alt="" fill sizes={PAPER_WHITE_SIZES} className="object-cover" loading="eager" decoding="sync" />}
              {/* Phones show only the chef: the garnish layers push the pan past the GPU memory budget on high-DPR screens. */}
              {APRON_DECOR.map(({ image, right, top, width }) => (
                <div key={`${right}-${top}`} data-tear-garnish className="absolute translate-x-1/2 -translate-y-1/2 motion-safe:will-change-transform pointer-coarse:hidden" style={{ right, top, width }}>
                  <div>
                    <Image src={image} alt="" decoding="sync" sizes="160px" className="block h-auto w-full [filter:drop-shadow(1px_3px_1px_#4f24294d)]" />
                  </div>
                </div>
              ))}
              <div
                data-tear-chef
                className="absolute right-(--chef-right) bottom-0 aspect-[1032/1194] w-(--chef-w) origin-bottom [filter:drop-shadow(1px_3px_1px_#4f24294d)] motion-safe:will-change-transform"
              >
                {nearby && <TearChef mode={chefMode} />}
              </div>
            </div>
            <div className="relative motion-safe:absolute motion-safe:inset-y-0 motion-safe:left-(--apron-w) motion-safe:z-0 motion-safe:w-full">
              <div ref={menuPanel} className="motion-safe:absolute motion-safe:inset-0 motion-safe:grid">
                {menu}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="menu-paper-passage" />
    </div>
  );
}
