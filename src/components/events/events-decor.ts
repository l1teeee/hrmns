import { TILE_SCREENS } from "./events-layout";
import { mulberry32, tornClipPath, tornFragmentClipPath } from "./torn-edge";

export type Orientation = "landscape" | "portrait";
export type Doodle = "star" | "bolt" | "scribble" | "arrow" | "circle" | "cross";
export type Pattern = "plain" | "dots" | "lines" | "grid";

type DecorBase = { id: string; x: number; y: number; w: number; r: number };
export type Decor =
  | (DecorBase & { kind: "scrap"; ratio: number; color: string; pattern: Pattern; clip: string })
  | (DecorBase & { kind: "strip"; ratio: number; color: string; pattern: Pattern; clip: string })
  | (DecorBase & { kind: "note"; text: string; clip: string })
  | (DecorBase & { kind: "tape"; tone: "yellow" | "beige" })
  | (DecorBase & { kind: "doodle"; doodle: Doodle; color: string });

const PAPER_COLORS = ["#efe6d0", "#efe6d0", "#d8c29d", "#d8c29d", "#ece9e2", "#ece9e2", "#f4b6cc", "#e2332f", "#f3c21c", "#2d55dc", "#1f1f1f"];
const PATTERNS: Pattern[] = ["plain", "plain", "dots", "lines", "grid"];
const INK_COLORS = ["#e80018", "#1f1f1f", "#2d55dc"];
const DOODLES: Doodle[] = ["star", "bolt", "scribble", "arrow", "circle", "cross"];
const NOTES = ["¡salud!", "esta noche", "trae a tu hermano", "sin mala leche", "música y ceviche", "nos vemos ahí", "hasta tarde", "¡atrevidos!"];
const GRID = { landscape: { colsPerScreen: 5, rows: 3, scale: 1 }, portrait: { colsPerScreen: 2, rows: 5, scale: 2.2 } } as const;
const KEEP_OUT = { landscape: { x1: 28, x2: 74, y1: 16, y2: 82 }, portrait: { x1: 8, x2: 88, y1: 34, y2: 66 } } as const;

export function buildDecor(orientation: Orientation, screens: number, seed: number): Decor[] {
  const random = mulberry32(seed);
  const pick = <T,>(list: readonly T[]): T => list[Math.floor(random() * list.length)];
  const between = (a: number, b: number) => a + random() * (b - a);
  const seedFromRandom = () => Math.floor(random() * 1e9);

  const { colsPerScreen, rows, scale } = GRID[orientation];
  const keepOut = KEEP_OUT[orientation];
  const cols = screens * colsPerScreen;
  const cellW = (screens * 100) / cols;
  const cellH = 100 / rows;
  const items: Decor[] = [];

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const x = (col + between(.15, .85)) * cellW;
      const y = (row + between(.15, .85)) * cellH;
      if (x >= keepOut.x1 && x <= keepOut.x2 && y >= keepOut.y1 && y <= keepOut.y2) continue;

      if (random() < .7) {
        items.push({
          id: `${orientation}-${row}-${col}-scrap`,
          kind: "scrap",
          x,
          y,
          w: between(7, 15) * scale,
          r: between(-25, 25),
          ratio: between(.6, 1.6),
          color: pick(PAPER_COLORS),
          pattern: pick(PATTERNS),
          clip: tornFragmentClipPath(seedFromRandom()),
        });
      } else {
        items.push({
          id: `${orientation}-${row}-${col}-strip`,
          kind: "strip",
          x,
          y,
          w: between(12, 22) * scale,
          r: between(-25, 25),
          ratio: between(5, 9),
          color: pick(PAPER_COLORS),
          pattern: pick(PATTERNS),
          clip: tornClipPath(seedFromRandom(), ["top", "right", "bottom", "left"]),
        });
      }

      if (random() < .18) {
        items.push({
          id: `${orientation}-${row}-${col}-note`,
          kind: "note",
          x: x + between(-4, 4) * scale,
          y: y + between(-6, 6),
          w: between(9, 12) * scale,
          r: between(-12, 12),
          text: pick(NOTES),
          clip: tornClipPath(seedFromRandom(), ["top", "right", "bottom", "left"]),
        });
      }

      if (random() < .3) {
        items.push({
          id: `${orientation}-${row}-${col}-tape`,
          kind: "tape",
          x: x + between(-5, 5) * scale,
          y: y + between(-10, 10),
          w: between(4, 7) * scale,
          r: between(-60, 60),
          tone: random() < .5 ? "yellow" : "beige",
        });
      }

      if (random() < .5) {
        items.push({
          id: `${orientation}-${row}-${col}-doodle`,
          kind: "doodle",
          x: x + between(-6, 6) * scale,
          y: y + between(-12, 12),
          w: between(3, 6) * scale,
          r: between(-30, 30),
          doodle: pick(DOODLES),
          color: pick(INK_COLORS),
        });
      }
    }
  }

  return items;
}

export const DECOR: Record<Orientation, readonly Decor[]> = {
  landscape: buildDecor("landscape", TILE_SCREENS.landscape, 97),
  portrait: buildDecor("portrait", TILE_SCREENS.portrait, 131),
};
