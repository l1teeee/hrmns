"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import Image from "next/image";
import { DecorLayer } from "./decor-layer";
import { EventArt, EventsTitle } from "./events-art";
import { EventsGallery } from "./events-gallery";
import { PIECES, TILE_SCREENS, pieceKey, type Piece } from "./events-layout";
import { EVENT_PHOTOS } from "./events-media";
import { tornClipPath } from "./torn-edge";
import "./events.css";

gsap.registerPlugin(useGSAP, Draggable, InertiaPlugin);

const PIECE_SIZES = "(max-aspect-ratio: 1/1) 55vw, 30vw";

function isInitialViewportPiece(piece: Piece): boolean {
  const [lx] = piece.landscape;
  const [px] = piece.portrait;
  return (lx >= 0 && lx <= 100) || (px >= 0 && px <= 100);
}

function CollagePiece({ piece, index, preload }: { piece: Piece; index: number; preload: boolean }) {
  const [x, y, width] = piece.landscape;
  const [portraitX, portraitY, portraitWidth] = piece.portrait;
  const media = piece.kind === "photo" ? EVENT_PHOTOS[piece.photo] : undefined;
  const eager = preload && isInitialViewportPiece(piece);
  return (
    <div
      className="events-piece"
      data-kind={piece.kind}
      style={{
        "--x": `${x}%`, "--y": `${y}%`, "--w": width,
        "--px": `${portraitX}%`, "--py": `${portraitY}%`, "--pw": portraitWidth,
        "--r": `${piece.r}deg`,
        "--i": index, "--depth": (index % 3) - 1,
      } as CSSProperties}
    >
      <div
        className="events-paper"
        data-frame={piece.kind === "art" ? undefined : piece.frame}
        data-art={piece.kind === "art" ? piece.art : undefined}
        style={{ aspectRatio: piece.ratio, clipPath: piece.torn ? tornClipPath(piece.torn.seed, piece.torn.edges) : undefined }}
      >
        {media && piece.kind === "photo" ? (
          <div className="events-photo-box" data-tone={piece.tone}>
            <Image
              src={media.kind === "image" ? media.src : media.poster}
              alt={media.alt}
              fill
              loading={eager ? "eager" : "lazy"}
              decoding="async"
              placeholder={media.kind === "image" && typeof media.src !== "string" ? "blur" : undefined}
              sizes={PIECE_SIZES}
              draggable={false}
              className="events-photo"
              style={{ objectPosition: media.position }}
            />
          </div>
        ) : null}
        {piece.kind === "slot" && <div className="events-slot"><span>foto</span></div>}
        {piece.kind === "art" && <EventArt art={piece.art} />}
        <span aria-hidden="true" className="events-grain paper-grain" />
      </div>
      {piece.tape && (
        <span
          aria-hidden="true"
          className="events-tape"
          data-tone={piece.tape.tone}
          style={{ "--tape-x": `${piece.tape.x}%`, "--tape-y": `${piece.tape.y}%`, "--tape-w": `${piece.tape.w}%`, "--tape-r": `${piece.tape.r}deg` } as CSSProperties}
        />
      )}
    </div>
  );
}

function Bolt({ flipped }: { flipped?: boolean }) {
  return (
    <svg viewBox="0 0 92 32" aria-hidden="true" className={flipped ? "events-bolt events-bolt-flipped" : "events-bolt"}>
      <polygon points="0,30 46,8 42,17 92,0 43,28 47,21" />
    </svg>
  );
}

function CollageTile({ copy, preload, onOpenGallery }: { copy: boolean; preload: boolean; onOpenGallery: () => void }) {
  return (
    <div className="events-tile" data-copy={copy ? "" : undefined} aria-hidden={copy || undefined}>
      <DecorLayer layer="under" />
      {PIECES.map((piece, index) => (
        <CollagePiece key={pieceKey(piece)} piece={piece} index={index} preload={preload && !copy} />
      ))}
      <DecorLayer layer="over" />
      <div className="events-lockup">
        {copy ? (
          <p className="events-title"><EventsTitle /></p>
        ) : (
          <h2 className="events-title" id="events-title">
            <span className="sr-only">Eventos</span>
            <EventsTitle />
          </h2>
        )}
        <p className="events-subtitle">
          <Bolt />
          <span>Amigos y hermanos</span>
          <Bolt flipped />
        </p>
        <button type="button" aria-haspopup="dialog" tabIndex={copy ? -1 : undefined} className="events-cta" onClick={onOpenGallery}>Ver eventos</button>
      </div>
    </div>
  );
}

export function EventsCollage({ active, preload = active }: { active: boolean; preload?: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const panToRef = useRef<((x: number) => void) | null>(null);
  const galleryRef = useRef<HTMLDialogElement>(null);
  const [galleryOpen, setGalleryOpen] = useState(false);

  useGSAP(() => {
    if (!active) return;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) {
      throw new Error("EventsCollage needs its stage and canvas to be mounted.");
    }

    const media = gsap.matchMedia();
    media.add({ always: "all", touch: "(pointer: coarse)", reduce: "(prefers-reduced-motion: reduce)" }, ({ conditions }) => {
      const touch = conditions?.touch;
      const portraitQuery = window.matchMedia("(max-aspect-ratio: 1/1)");
      const tileWidth = () => canvas.offsetWidth * (portraitQuery.matches ? TILE_SCREENS.portrait : TILE_SCREENS.landscape);
      let wrapX = gsap.utils.wrap(-tileWidth(), 0);
      const panTo = (x: number) => {
        gsap.set(canvas, { x: wrapX(x) });
      };
      const proxy = document.createElement("div");
      const [drag] = Draggable.create(proxy, {
        trigger: stage,
        type: "x",
        allowNativeTouchScrolling: true,
        minimumMovement: touch ? 24 : 3,
        dragClickables: false,
        inertia: !conditions?.reduce,
        onPress() {
          gsap.set(proxy, { x: gsap.getProperty(canvas, "x") });
          this.update();
        },
        onDrag() {
          panTo(this.x);
        },
        onThrowUpdate() {
          panTo(this.x);
        },
      });
      panToRef.current = panTo;
      const observer = new ResizeObserver(() => {
        wrapX = gsap.utils.wrap(-tileWidth(), 0);
        panTo(Number(gsap.getProperty(canvas, "x")));
      });
      observer.observe(stage);

      return () => {
        observer.disconnect();
        drag.kill();
        panToRef.current = null;
      };
    });
    return () => media.revert();
  }, { scope: stageRef, dependencies: [active], revertOnUpdate: true });

  function onCanvasKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const panTo = panToRef.current;
    const canvas = canvasRef.current;
    if (!panTo || !canvas || event.target !== event.currentTarget) return;

    const step = 150;
    const x = Number(gsap.getProperty(canvas, "x"));
    let nextX: number;
    switch (event.key) {
      case "ArrowLeft":
        nextX = x + step;
        break;
      case "ArrowRight":
        nextX = x - step;
        break;
      case "Home":
        nextX = 0;
        break;
      default:
        return;
    }
    event.preventDefault();
    gsap.killTweensOf(canvas);
    panTo(nextX);
  }

  function openGallery() {
    const gallery = galleryRef.current;
    if (!gallery) {
      throw new Error("The events gallery is not mounted.");
    }
    setGalleryOpen(true);
    gallery.showModal();
  }

  return (
    <>
      <div
        ref={stageRef}
        data-active={active ? "" : undefined}
        className="events-stage"
        role="region"
        aria-label="Collage de eventos. Arrastrá o usá las flechas para explorar."
        tabIndex={active ? 0 : -1}
        onKeyDown={onCanvasKeyDown}
      >
        <svg aria-hidden="true" focusable="false" className="events-defs">
          <filter id="events-warp" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="turbulence" baseFrequency=".012" numOctaves="2" seed="7" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="38" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
        <div
          ref={canvasRef}
          className="events-canvas"
          style={{ "--tile-landscape": `${TILE_SCREENS.landscape * 100}%`, "--tile-portrait": `${TILE_SCREENS.portrait * 100}%` } as CSSProperties}
        >
          <CollageTile copy={false} preload={preload} onOpenGallery={openGallery} />
          <CollageTile copy preload={false} onOpenGallery={openGallery} />
        </div>
      </div>
      <EventsGallery ref={galleryRef} open={galleryOpen} onClose={() => setGalleryOpen(false)} />
    </>
  );
}
