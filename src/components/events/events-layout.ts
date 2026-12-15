import type { Edge } from "./torn-edge";

// Centre and width in percent of the piece.
export type Tape = { x: number; y: number; w: number; r: number; tone: "yellow" | "beige" };
export type Art = "vinyl" | "speakers" | "swirl" | "waves" | "sunburst";

// Centre x, centre y and width as percentages of the collage.
type Spot = readonly [x: number, y: number, width: number];

type PieceBase = {
  landscape: Spot;
  portrait: Spot;
  ratio: string;
  r: number;
  torn?: { seed: number; edges: readonly Edge[] };
  tape?: Tape;
};

export type Piece =
  | (PieceBase & { kind: "photo"; photo: number; frame: "white" | "print"; tone: "color" | "halftone" })
  | (PieceBase & { kind: "art"; art: Art });

const ALL_EDGES: readonly Edge[] = ["top", "right", "bottom", "left"];

// Later pieces overlap the prints behind them, as on the reference poster.
export const PIECES: readonly Piece[] = [
  { kind: "art", art: "speakers", landscape: [8, 63, 14], portrait: [11, 75, 25], ratio: "5 / 8", r: -5, torn: { seed: 53, edges: ALL_EDGES } },
  { kind: "art", art: "vinyl", landscape: [39, 13, 19], portrait: [54, 12, 31], ratio: "1 / 1", r: 5, torn: { seed: 11, edges: ALL_EDGES } },
  { kind: "art", art: "waves", landscape: [83, 71, 21], portrait: [89, 77, 36], ratio: "1 / 1", r: 7, torn: { seed: 37, edges: ALL_EDGES } },
  { kind: "art", art: "swirl", landscape: [45, 92, 20], portrait: [28, 94, 45], ratio: "7 / 5", r: -7, torn: { seed: 71, edges: ALL_EDGES } },
  { kind: "photo", photo: 1, landscape: [65, 13, 27], portrait: [31, 26, 48], frame: "print", tone: "halftone", ratio: "7 / 4", r: -4, torn: { seed: 23, edges: ["bottom", "left"] } },
  { kind: "photo", photo: 4, landscape: [24, 85, 26], portrait: [29, 85, 53], frame: "print", tone: "halftone", ratio: "7 / 4", r: 5, torn: { seed: 67, edges: ["top", "right"] } },
  { kind: "photo", photo: 0, landscape: [15, 23, 28], portrait: [24, 14, 43], frame: "white", tone: "color", ratio: "4 / 3", r: -5, tape: { x: 36, y: 1, w: 32, r: -4, tone: "yellow" } },
  { kind: "photo", photo: 2, landscape: [87, 29, 22], portrait: [81, 21, 35], frame: "white", tone: "color", ratio: "13 / 14", r: -8 },
  { kind: "photo", photo: 3, landscape: [21, 59, 20], portrait: [22, 78, 35], frame: "white", tone: "color", ratio: "1 / 1", r: 10 },
  { kind: "art", art: "sunburst", landscape: [86, 84, 15], portrait: [87, 85, 32], ratio: "1 / 1", r: 13, torn: { seed: 41, edges: ALL_EDGES } },
  { kind: "photo", photo: 5, landscape: [64, 89, 25], portrait: [62, 91, 52], frame: "white", tone: "color", ratio: "3 / 2", r: -5, tape: { x: 45, y: 0, w: 25, r: -3, tone: "beige" } },
  { kind: "photo", photo: 6, landscape: [-23, 27, 21], portrait: [-23, 26, 43], frame: "white", tone: "color", ratio: "4 / 5", r: 5, tape: { x: 55, y: 1, w: 29, r: 4, tone: "beige" } },
  { kind: "photo", photo: 7, landscape: [-23, 76, 24], portrait: [-23, 74, 48], frame: "white", tone: "color", ratio: "5 / 4", r: -7 },
  { kind: "photo", photo: 8, landscape: [-72, 25, 22], portrait: [-75, 27, 41], frame: "print", tone: "halftone", ratio: "4 / 5", r: 4, torn: { seed: 83, edges: ALL_EDGES } },
  { kind: "photo", photo: 9, landscape: [-72, 72, 25], portrait: [-75, 74, 44], frame: "white", tone: "color", ratio: "4 / 3", r: -5 },
  { kind: "photo", photo: 10, landscape: [-48, 49, 23], portrait: [-48, 50, 42], frame: "white", tone: "color", ratio: "4 / 3", r: 5 },
  { kind: "photo", photo: 11, landscape: [123, 25, 25], portrait: [123, 27, 46], frame: "print", tone: "halftone", ratio: "3 / 2", r: -5, torn: { seed: 29, edges: ALL_EDGES } },
  { kind: "photo", photo: 12, landscape: [122, 76, 23], portrait: [124, 72, 43], frame: "white", tone: "color", ratio: "4 / 5", r: 6 },
  { kind: "photo", photo: 13, landscape: [176, 25, 23], portrait: [175, 26, 44], frame: "white", tone: "color", ratio: "4 / 3", r: 5 },
  { kind: "photo", photo: 14, landscape: [174, 76, 24], portrait: [174, 74, 44], frame: "white", tone: "color", ratio: "4 / 5", r: -6 },
  { kind: "photo", photo: 15, landscape: [149, 49, 23], portrait: [149, 49, 42], frame: "white", tone: "color", ratio: "3 / 2", r: -4, tape: { x: 48, y: 1, w: 26, r: 3, tone: "yellow" } },
];
