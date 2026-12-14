import clsx from "clsx";
import paperEdgeWide1 from "@/assets/hero/paper-edge-wide-1.webp";
import paperEdgeWide2 from "@/assets/hero/paper-edge-wide-2.webp";
import paperEdgeWide3 from "@/assets/hero/paper-edge-wide-3.webp";
import paperEdgeWidePink1 from "@/assets/hero/paper-edge-wide-pink-1.webp";
import paperEdgeWidePink2 from "@/assets/hero/paper-edge-wide-pink-2.webp";
import paperEdgeWidePink3 from "@/assets/hero/paper-edge-wide-pink-3.webp";

const FRAMES = {
  cream: [paperEdgeWide1, paperEdgeWide2, paperEdgeWide3],
  pink: [paperEdgeWidePink1, paperEdgeWidePink2, paperEdgeWidePink3],
} as const;

// The first frame always shows; the other two fade in and out on top of it in a 1 s loop (1, 2, 3, 1), so the opaque band never lets the paper show through.
const FRAME_ANIMATIONS = ["", "opacity-0 motion-safe:animate-hero-edge-b", "opacity-0 motion-safe:animate-hero-edge-c"] as const;

type PaperFrameProps = {
  tone?: keyof typeof FRAMES;
  still?: boolean;
};

// The torn-paper frame whose inner edge redraws itself. Render it last inside a `relative` section.
// `still` draws only the first frame (no redraw loop).
export function PaperFrame({ tone = "cream", still = false }: PaperFrameProps) {
  const frames = still ? FRAMES[tone].slice(0, 1) : FRAMES[tone];

  return (
    <>
      {frames.map((image, index) => (
        <div
          key={image.src}
          aria-hidden="true"
          className={clsx("paper-edge-wide pointer-events-none absolute inset-0 z-20", FRAME_ANIMATIONS[index])}
          style={{ borderImageSource: `url(${image.src})` }}
        />
      ))}
    </>
  );
}
