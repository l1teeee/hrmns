import type { Edge } from "./torn-edge";

// Centre and width in percent of the piece.
export type Tape = { x: number; y: number; w: number; r: number; tone: "yellow" | "beige" };
export type Art = "vinyl" | "speakers" | "swirl" | "waves" | "sunburst" | "ticket";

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
  | (PieceBase & { kind: "art"; art: Art })
  | (PieceBase & { kind: "slot"; slot: number; frame: "white" | "print" });

export function pieceKey(piece: Piece): string {
  switch (piece.kind) {
    case "photo":
      return `photo-${piece.photo}`;
    case "art":
      return `art-${piece.art}`;
    case "slot":
      return `slot-${piece.slot}`;
  }
}

const ALL_EDGES: readonly Edge[] = ["top", "right", "bottom", "left"];

// Width of one collage tile in screens; the tile is rendered twice so the strip can wrap endlessly.
export const TILE_SCREENS = { landscape: 3, portrait: 5 } as const;

// Later pieces overlap the prints behind them, as on the reference poster.
export const PIECES: readonly Piece[] = [
  { kind: "art", art: "speakers", landscape: [8, 76, 9], portrait: [12, 78, 20], ratio: "5 / 8", r: -5, torn: { seed: 53, edges: ALL_EDGES } },
  { kind: "art", art: "vinyl", landscape: [38, 9, 10], portrait: [76, 10, 28], ratio: "1 / 1", r: 5, torn: { seed: 11, edges: ALL_EDGES } },
  { kind: "art", art: "waves", landscape: [91, 72, 11], portrait: [82, 76, 28], ratio: "1 / 1", r: 7, torn: { seed: 37, edges: ALL_EDGES } },
  { kind: "art", art: "swirl", landscape: [41, 89, 12], portrait: [176, 76, 36], ratio: "7 / 5", r: -7, torn: { seed: 71, edges: ALL_EDGES } },
  { kind: "photo", photo: 1, landscape: [62, 11, 18], portrait: [128, 14, 50], frame: "print", tone: "halftone", ratio: "7 / 4", r: -4, torn: { seed: 23, edges: ["bottom", "left"] } },
  { kind: "photo", photo: 4, landscape: [158, 78, 17], portrait: [276, 64, 44], frame: "print", tone: "halftone", ratio: "7 / 4", r: 5, torn: { seed: 67, edges: ["top", "right"] } },
  { kind: "photo", photo: 0, landscape: [13, 22, 17], portrait: [27, 15, 44], frame: "white", tone: "color", ratio: "4 / 3", r: -5, tape: { x: 36, y: 1, w: 32, r: -4, tone: "yellow" } },
  { kind: "photo", photo: 2, landscape: [87, 24, 14], portrait: [80, 27, 32], frame: "white", tone: "color", ratio: "13 / 14", r: -8 },
  { kind: "photo", photo: 3, landscape: [22, 72, 13], portrait: [42, 80, 30], frame: "white", tone: "color", ratio: "1 / 1", r: 10 },
  { kind: "art", art: "sunburst", landscape: [234, 48, 9], portrait: [228, 86, 26], ratio: "1 / 1", r: 13, torn: { seed: 41, edges: ALL_EDGES } },
  { kind: "photo", photo: 5, landscape: [62, 88, 15], portrait: [160, 48, 46], frame: "white", tone: "color", ratio: "3 / 2", r: -5, tape: { x: 45, y: 0, w: 25, r: -3, tone: "beige" } },
  { kind: "photo", photo: 6, landscape: [110, 30, 13], portrait: [124, 66, 36], frame: "white", tone: "color", ratio: "4 / 5", r: 5, tape: { x: 55, y: 1, w: 29, r: 4, tone: "beige" } },
  { kind: "photo", photo: 7, landscape: [113, 76, 15], portrait: [226, 18, 44], frame: "white", tone: "color", ratio: "5 / 4", r: -7 },
  { kind: "photo", photo: 8, landscape: [190, 30, 13], portrait: [272, 88, 30], frame: "print", tone: "halftone", ratio: "4 / 5", r: 4, torn: { seed: 83, edges: ALL_EDGES } },
  { kind: "photo", photo: 9, landscape: [192, 76, 15], portrait: [326, 20, 42], frame: "white", tone: "color", ratio: "4 / 3", r: -5 },
  { kind: "photo", photo: 10, landscape: [156, 22, 15], portrait: [274, 30, 40], frame: "white", tone: "color", ratio: "4 / 3", r: 5 },
  { kind: "photo", photo: 11, landscape: [212, 24, 16], portrait: [370, 40, 46], frame: "print", tone: "halftone", ratio: "3 / 2", r: -5, torn: { seed: 29, edges: ALL_EDGES } },
  { kind: "photo", photo: 12, landscape: [214, 72, 13], portrait: [324, 58, 34], frame: "white", tone: "color", ratio: "4 / 5", r: 6 },
  { kind: "photo", photo: 13, landscape: [255, 76, 15], portrait: [430, 78, 42], frame: "white", tone: "color", ratio: "4 / 3", r: 5 },
  { kind: "photo", photo: 14, landscape: [280, 46, 13], portrait: [424, 24, 34], frame: "white", tone: "color", ratio: "4 / 5", r: -6 },
  { kind: "photo", photo: 15, landscape: [256, 20, 16], portrait: [470, 46, 44], frame: "white", tone: "color", ratio: "3 / 2", r: -4, tape: { x: 48, y: 1, w: 26, r: 3, tone: "yellow" } },
  { kind: "art", art: "ticket", landscape: [136, 12, 10], portrait: [122, 36, 36], ratio: "5 / 2", r: -9 },
  { kind: "photo", photo: 17, landscape: [134, 50, 10], portrait: [232, 52, 32], frame: "print", tone: "color", ratio: "535 / 867", r: 4, tape: { x: 50, y: 1, w: 40, r: -3, tone: "yellow" } },
  { kind: "photo", photo: 16, landscape: [236, 80, 9], portrait: [178, 18, 32], frame: "print", tone: "color", ratio: "732 / 926", r: -3, tape: { x: 50, y: 1, w: 40, r: 4, tone: "beige" } },
  { kind: "slot", slot: 0, landscape: [27, 42, 9], portrait: [372, 66, 34], frame: "white", ratio: "4 / 5", r: -6 },
  { kind: "slot", slot: 1, landscape: [78, 52, 9], portrait: [478, 80, 34], frame: "white", ratio: "4 / 5", r: 7, tape: { x: 50, y: 1, w: 34, r: -4, tone: "yellow" } },
  { kind: "slot", slot: 2, landscape: [122, 52, 8], portrait: [330, 86, 36], frame: "print", ratio: "4 / 5", r: 4 },
  { kind: "slot", slot: 3, landscape: [150, 50, 9], portrait: [426, 52, 30], frame: "white", ratio: "4 / 3", r: -5 },
  { kind: "slot", slot: 4, landscape: [174, 22, 11], portrait: [476, 14, 30], frame: "white", ratio: "3 / 2", r: 6, tape: { x: 50, y: 1, w: 30, r: 3, tone: "beige" } },
  { kind: "slot", slot: 5, landscape: [173, 84, 11], portrait: [60, 95, 30], frame: "print", ratio: "4 / 3", r: -7 },
  { kind: "slot", slot: 6, landscape: [234, 16, 10], portrait: [180, 96, 28], frame: "white", ratio: "4 / 3", r: 5 },
  { kind: "slot", slot: 7, landscape: [256, 48, 10], portrait: [130, 88, 34], frame: "white", ratio: "3 / 2", r: -4, tape: { x: 50, y: 1, w: 30, r: -5, tone: "yellow" } },
  { kind: "slot", slot: 8, landscape: [280, 14, 9], portrait: [226, 34, 24], frame: "print", ratio: "1 / 1", r: 8 },
  { kind: "slot", slot: 9, landscape: [283, 84, 11], portrait: [330, 40, 26], frame: "white", ratio: "4 / 3", r: -6 },
];
