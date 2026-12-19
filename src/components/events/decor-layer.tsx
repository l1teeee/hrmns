import type { CSSProperties } from "react";
import { DECOR, type Decor, type Doodle, type Orientation } from "./events-decor";

const ORIENTATIONS: readonly Orientation[] = ["landscape", "portrait"];

function isInLayer(item: Decor, layer: "under" | "over"): boolean {
  switch (item.kind) {
    case "scrap":
    case "strip":
    case "note":
      return layer === "under";
    case "tape":
    case "doodle":
      return layer === "over";
  }
}

function DoodlePath({ doodle }: { doodle: Doodle }) {
  switch (doodle) {
    case "star":
      return <path d="M50 5V95M5 50H95M18 18L82 82M82 18L18 82" strokeWidth="9" />;
    case "bolt":
      return <path d="M8 70 L52 30 L46 50 L92 20 L48 64 L54 46 Z" fill="currentColor" stroke="none" />;
    case "scribble":
      return <path d="M10 60 C20 20 40 20 35 55 S60 85 65 45 S85 15 90 50" strokeWidth="7" />;
    case "arrow":
      return <path d="M10 80 C30 30 60 20 85 30 M70 15 L88 30 L68 42" strokeWidth="7" />;
    case "circle":
      return <path d="M50 12 C80 10 94 35 88 60 C80 88 30 92 14 66 C2 44 22 14 56 16" strokeWidth="6" />;
    case "cross":
      return <path d="M20 20 L80 80 M80 20 L20 80" strokeWidth="10" />;
  }
}

function DecorContent({ item }: { item: Decor }) {
  switch (item.kind) {
    case "scrap":
    case "strip":
      return (
        <div
          className="events-decor-paper"
          data-pattern={item.pattern}
          style={{ aspectRatio: item.ratio, background: item.color, clipPath: item.clip }}
        />
      );
    case "note":
      return (
        <div className="events-decor-paper events-decor-note" style={{ aspectRatio: 16 / 5, clipPath: item.clip }}>
          <svg viewBox="0 0 160 50">
            <text x="80" y="33" textAnchor="middle">{item.text}</text>
          </svg>
        </div>
      );
    case "tape":
      return <span className="events-decor-tape" data-tone={item.tone} />;
    case "doodle":
      return (
        <svg
          viewBox="0 0 100 100"
          className="events-doodle"
          style={{ color: item.color }}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <DoodlePath doodle={item.doodle} />
        </svg>
      );
  }
}

export function DecorLayer({ layer }: { layer: "under" | "over" }) {
  return (
    <>
      {ORIENTATIONS.map((orientation) => (
        <div
          key={orientation}
          aria-hidden="true"
          className="events-decor-layer"
          data-orient={orientation}
          data-layer={layer}
        >
          {DECOR[orientation].filter((item) => isInLayer(item, layer)).map((item) => (
            <div
              key={item.id}
              className="events-decor"
              data-kind={item.kind}
              style={{ "--x": `${item.x}%`, "--y": `${item.y}%`, "--w": item.w, "--r": `${item.r}deg` } as CSSProperties}
            >
              <DecorContent item={item} />
            </div>
          ))}
        </div>
      ))}
    </>
  );
}
