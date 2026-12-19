export type Edge = "top" | "right" | "bottom" | "left";

const STEP = 2.5; // percent between two points of a torn edge
const DEPTH = 2.4; // deepest tear, in percent of the box

// A seeded generator keeps every outline identical on the server and the client.
function mulberry32(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function tornClipPath(seed: number, edges: readonly Edge[]): string {
  const random = mulberry32(seed);
  const tear = () => (random() < .15 ? DEPTH * 1.6 : DEPTH * random());
  const points: string[] = [];
  const add = (x: number, y: number) => points.push(`${x.toFixed(2)}% ${y.toFixed(2)}%`);
  for (let x = 0; x <= 100; x += STEP) add(x, edges.includes("top") ? tear() : 0);
  for (let y = 0; y <= 100; y += STEP) add(edges.includes("right") ? 100 - tear() : 100, y);
  for (let x = 100; x >= 0; x -= STEP) add(x, edges.includes("bottom") ? 100 - tear() : 100);
  for (let y = 100; y >= 0; y -= STEP) add(edges.includes("left") ? tear() : 0, y);
  return `polygon(${points.join(", ")})`;
}
