import type { MediaSlot } from "./events-media";
import type { Edge } from "./torn-edge";

// Centre (x, y) in percent of the canvas, width w in percent of the canvas width, rotation r in degrees.
export type Box = { x: number; y: number; w: number; r: number };
// Centre and width in percent of the piece.
export type Tape = { x: number; y: number; w: number; r: number; tone: "yellow" | "beige" };
export type Art = "vinyl" | "speakers" | "swirl" | "waves" | "sunburst";

type PieceBase = {
  landscape: Box;
  portrait: Box;
  ratio: string;
  // When the piece cuts in after the collage starts; the order is deliberately shuffled.
  appearMs: number;
  torn?: { seed: number; edges: readonly Edge[] };
  tape?: Tape;
};

export type Piece =
  | (PieceBase & { kind: "photo"; slot: MediaSlot; frame: "white" | "print"; tone: "color" | "halftone" })
  | (PieceBase & { kind: "art"; art: Art });

const ALL_EDGES: readonly Edge[] = ["top", "right", "bottom", "left"];

// Listed bottom to top: later pieces overlap earlier ones, and they cut in in this order.
export const PIECES: Piece[] = [
  { kind: "art", art: "vinyl", ratio: "1 / 1", appearMs: 2080, landscape: { x: 39.2, y: 15, w: 18.2, r: -3 }, portrait: { x: 82, y: 6, w: 34, r: -3 }, torn: { seed: 11, edges: ALL_EDGES } },
  { kind: "photo", slot: "topCenter", frame: "print", tone: "halftone", ratio: "7 / 4", appearMs: 1080, landscape: { x: 66.7, y: 14, w: 27.3, r: -2 }, portrait: { x: 70, y: 19, w: 50, r: -2 }, torn: { seed: 23, edges: ["bottom", "left"] } },
  { kind: "art", art: "waves", ratio: "1 / 1", appearMs: 2410, landscape: { x: 82.5, y: 70, w: 20.5, r: -2 }, portrait: { x: 90, y: 88, w: 28, r: -2 }, torn: { seed: 37, edges: ALL_EDGES } },
  { kind: "art", art: "sunburst", ratio: "7 / 5", appearMs: 990, landscape: { x: 87, y: 82.5, w: 15.5, r: 10 }, portrait: { x: 76, y: 96, w: 26, r: 10 }, torn: { seed: 41, edges: ALL_EDGES } },
  { kind: "art", art: "speakers", ratio: "5 / 8", appearMs: 1750, landscape: { x: 7.8, y: 63, w: 13, r: -2 }, portrait: { x: 6, y: 22, w: 16, r: -3 }, torn: { seed: 53, edges: ALL_EDGES }, tape: { x: 45, y: 2, w: 46, r: -3, tone: "yellow" } },
  { kind: "photo", slot: "bottomLeft", frame: "print", tone: "halftone", ratio: "13 / 6", appearMs: 2310, landscape: { x: 25, y: 85.5, w: 25.5, r: -2 }, portrait: { x: 22, y: 91, w: 44, r: -2 }, torn: { seed: 67, edges: ["top", "right"] } },
  { kind: "art", art: "swirl", ratio: "7 / 5", appearMs: 1410, landscape: { x: 43.5, y: 92, w: 15.5, r: -6 }, portrait: { x: 40, y: 98, w: 28, r: -6 }, torn: { seed: 71, edges: ["top", "right", "left"] } },
  { kind: "photo", slot: "topLeft", frame: "white", tone: "color", ratio: "4 / 3", appearMs: 850, landscape: { x: 15.9, y: 24.3, w: 28.1, r: -4 }, portrait: { x: 30, y: 11, w: 52, r: -4 }, tape: { x: 30, y: 1, w: 36, r: -6, tone: "yellow" } },
  { kind: "photo", slot: "topRight", frame: "white", tone: "color", ratio: "13 / 14", appearMs: 1670, landscape: { x: 87.7, y: 29.6, w: 22.2, r: -5 }, portrait: { x: 74, y: 68, w: 40, r: -5 } },
  { kind: "photo", slot: "bottomCenter", frame: "white", tone: "color", ratio: "3 / 2", appearMs: 1930, landscape: { x: 64, y: 91, w: 26.5, r: -4 }, portrait: { x: 56, y: 85, w: 46, r: -4 }, tape: { x: 45, y: 0, w: 25, r: -3, tone: "beige" } },
  { kind: "photo", slot: "middleLeft", frame: "white", tone: "color", ratio: "13 / 12", appearMs: 1290, landscape: { x: 20.5, y: 60, w: 20.5, r: 9 }, portrait: { x: 28, y: 67, w: 42, r: 9 } },
  { kind: "photo", slot: "upperCenter", frame: "white", tone: "color", ratio: "4 / 5", appearMs: 1180, landscape: { x: 50.5, y: 18, w: 11, r: 6 }, portrait: { x: 58, y: 9, w: 20, r: 6 }, tape: { x: 50, y: 0, w: 40, r: 4, tone: "beige" } },
  { kind: "photo", slot: "lowerCenterLeft", frame: "white", tone: "color", ratio: "1 / 1", appearMs: 1580, landscape: { x: 36, y: 74, w: 9, r: -7 }, portrait: { x: 92, y: 60, w: 18, r: -7 } },
  { kind: "photo", slot: "lowerCenterRight", frame: "print", tone: "halftone", ratio: "4 / 5", appearMs: 2230, landscape: { x: 70, y: 74, w: 9.5, r: 6 }, portrait: { x: 50, y: 93, w: 22, r: 6 }, torn: { seed: 83, edges: ALL_EDGES } },
  { kind: "photo", slot: "middleRight", frame: "white", tone: "color", ratio: "1 / 1", appearMs: 1860, landscape: { x: 76, y: 52, w: 10, r: -8 }, portrait: { x: 8, y: 80, w: 20, r: -8 }, tape: { x: 50, y: 0, w: 45, r: -5, tone: "yellow" } },
];
