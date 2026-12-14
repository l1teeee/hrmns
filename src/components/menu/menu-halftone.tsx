type Dot = {
  cx: number;
  cy: number;
  r: number;
};

function buildCornerDots(): Dot[] {
  const dots: Dot[] = [];
  const step = 15.5;
  for (let row = 0; row < 16; row += 1) {
    for (let col = 0; col < 15; col += 1) {
      const cx = Number((7.5 + col * step).toFixed(1));
      const cy = Number((7.5 + row * step).toFixed(1));
      const reach = (cx / 218) ** 0.86 + (cy / 238) ** 0.86;
      const strength = 1 - reach;
      if (strength > 0.04) {
        const r = Number((0.95 + 2.45 * strength ** 0.76).toFixed(2));
        dots.push({ cx, cy, r });
      }
    }
  }
  return dots;
}

function buildShoulderDots(): Dot[] {
  const dots: Dot[] = [];
  const step = 15.5;
  for (let row = 0; row < 19; row += 1) {
    for (let col = 0; col < 15; col += 1) {
      const cx = Number((8 + col * step).toFixed(1));
      const cy = Number((8 + row * step).toFixed(1));
      const dx = (cx - 176) / 168;
      const dy = (cy - 146) / 138;
      const dist = Math.hypot(dx, dy);
      if (dist < 0.95) {
        const strength = 1 - dist;
        const r = Number((0.9 + 2.35 * strength ** 0.74).toFixed(2));
        dots.push({ cx, cy, r });
      }
    }
  }
  return dots;
}

const CORNER_DOTS = buildCornerDots();
const SHOULDER_DOTS = buildShoulderDots();

type MenuHalftoneProps = {
  variant: "corner" | "shoulder";
  className?: string;
};

export function MenuHalftone({ variant, className }: MenuHalftoneProps) {
  const isCorner = variant === "corner";
  const dots = isCorner ? CORNER_DOTS : SHOULDER_DOTS;
  const viewBox = isCorner ? "0 0 220 240" : "0 0 220 285";
  const baseClass = isCorner
    ? "menu-poster-halftone menu-poster-halftone-corner"
    : "menu-poster-halftone menu-poster-halftone-shoulder";

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={viewBox}
      className={className ? `${baseClass} ${className}` : baseClass}
    >
      {dots.map(({ cx, cy, r }) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />
      ))}
    </svg>
  );
}
