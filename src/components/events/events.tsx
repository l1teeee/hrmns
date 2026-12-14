"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { EventArt } from "./events-art";
import { EventsGallery } from "./events-gallery";
import { PIECES, type Piece } from "./events-layout";
import { EVENT_MEDIA, type EventMedia } from "./events-media";
import { tornClipPath } from "./torn-edge";
import "./events.css";

function renderMedia(media: EventMedia, sizes: string) {
  if (media.kind === "image") {
    return (
      <Image
        src={media.src}
        alt={media.alt}
        fill
        sizes={sizes}
        className="events-photo"
        style={{ objectPosition: media.position }}
      />
    );
  }
  return (
    <video
      src={media.src}
      poster={media.poster}
      aria-label={media.alt}
      muted
      loop
      playsInline
      preload="metadata"
      className="events-photo"
      style={{ objectPosition: media.position }}
    />
  );
}

function CollagePiece({ piece }: { piece: Piece }) {
  return (
    <div
      className="events-piece"
      data-kind={piece.kind}
      style={{
        "--x": `${piece.landscape.x}%`, "--y": `${piece.landscape.y}%`, "--w": `${piece.landscape.w}cqw`, "--r": `${piece.landscape.r}deg`,
        "--px": `${piece.portrait.x}%`, "--py": `${piece.portrait.y}%`, "--pw": `${piece.portrait.w}cqw`, "--pr": `${piece.portrait.r}deg`,
        "--appear": `${piece.appearMs}ms`,
      } as CSSProperties}
    >
      <div
        className="events-paper"
        data-frame={piece.kind === "photo" ? piece.frame : undefined}
        data-art={piece.kind === "art" ? piece.art : undefined}
        style={{ aspectRatio: piece.ratio, clipPath: piece.torn ? tornClipPath(piece.torn.seed, piece.torn.edges) : undefined }}
      >
        {piece.kind === "photo" ? (
          <div className="events-photo-box" data-tone={piece.tone}>
            {renderMedia(EVENT_MEDIA[piece.slot], `(max-aspect-ratio: 1/1) ${piece.portrait.w}vw, ${piece.landscape.w}vw`)}
          </div>
        ) : (
          <EventArt art={piece.art} />
        )}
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
    <svg viewBox="0 0 60 16" aria-hidden="true" className={flipped ? "events-bolt events-bolt-flipped" : "events-bolt"}>
      <polygon points="0,16 31,4 27.5,8.5 60,0 28.5,12 32,7.5" />
    </svg>
  );
}

export function EventsCollage({ active }: { active: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDialogElement>(null);
  const [visible, setVisible] = useState(false);

  function openGallery() {
    const gallery = galleryRef.current;
    if (!gallery) {
      throw new Error("The events gallery is not mounted.");
    }
    gallery.showModal();
  }

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) {
      throw new Error("EventsCollage needs its stage element to be mounted.");
    }
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: .25 },
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) {
      throw new Error("EventsCollage needs its stage element to be mounted.");
    }
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (const video of Array.from(stage.querySelectorAll<HTMLVideoElement>(".events-canvas video"))) {
      if (reduceMotion) {
        video.setAttribute("controls", ""); // the visitor starts it
        continue;
      }
      if (active && visible) {
        video.play().catch((error: unknown) => {
          if (error instanceof DOMException && error.name === "NotAllowedError") {
            video.setAttribute("controls", ""); // autoplay was blocked: let the visitor start it
            return;
          }
          // pause() below rejects a pending play() with AbortError; that is not a failure.
          if (!(error instanceof DOMException && error.name === "AbortError")) {
            throw error;
          }
        });
      } else {
        video.pause();
      }
    }
  }, [active, visible]);

  return (
    <div ref={stageRef} data-active={active ? "" : undefined} className="events-stage">
      {/* The swirl piece is warped by this filter. */}
      <svg aria-hidden="true" focusable="false" className="events-defs">
        <filter id="events-warp" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="turbulence" baseFrequency=".012" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="38" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div className="events-canvas">
        {PIECES.map((piece, index) => <CollagePiece key={index} piece={piece} />)}
        <h2 className="events-title" id="events-title">Eventos</h2>
        <p className="events-subtitle">
          <Bolt />
          <span>Amigos y hermanos</span>
          <Bolt flipped />
        </p>
        <button type="button" aria-haspopup="dialog" className="events-cta" onClick={openGallery}>Ver eventos</button>
        <span aria-hidden="true" className="events-serial">000567</span>
      </div>
      <EventsGallery ref={galleryRef} />
    </div>
  );
}
