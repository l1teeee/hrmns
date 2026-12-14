import clsx from "clsx";

// Three short marker strokes fanned towards the text they frame; flipped mirrors them for the right-hand side.
export function StoryTicks({ className, flipped = false }: { className: string; flipped?: boolean }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false" className={clsx("overflow-visible", flipped && "-scale-x-100", className)}>
      <g className="stroke-hot-pink" strokeWidth={4} strokeLinecap="round">
        <path d="M6 6 30 17" />
        <path d="M2 21h30" />
        <path d="M6 36 30 26" />
      </g>
    </svg>
  );
}
