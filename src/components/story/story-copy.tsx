import { StoryTicks } from "./story-ticks";

const DIVIDER_PATH = "M2 23C30 6 160 -2 268 10C312 15 348 27 368 37C372 40 369 45 364 44C342 38 308 31 266 27C170 17 62 24 16 35C5 38 -1 28 2 23Z";

export function StoryCopy() {
  return (
    <>
      <p className="absolute inset-x-0 top-[33.2%] mx-auto w-fit whitespace-nowrap font-hand text-[length:4cqw] font-bold leading-[1.45] text-ink [-webkit-text-stroke:0.025em_currentColor] [paint-order:stroke_fill] stage:inset-x-auto stage:left-[57%] stage:mx-0 stage:w-[38%] stage:text-center stage:top-[68.34%] stage:text-[length:1.72cqw] stage:leading-[1.22] story-await motion-safe:animate-story-copy-in">
        Somos Hermanos de Leche, un proyecto{" "}
        <br />
        independiente de San Salvador que mezcla{" "}
        <br />
        ceviches, cultura gráfica, música y amigos.
      </p>
      <svg viewBox="0 0 372 48" preserveAspectRatio="none" aria-hidden="true" focusable="false" className="absolute left-[35.9%] top-[41.5%] h-[1.6cqw] w-[27.2%] overflow-visible stage:hidden story-await motion-safe:animate-story-copy-in">
        <path d={DIVIDER_PATH} className="fill-hot-pink" />
      </svg>
      <div className="absolute inset-x-0 top-[44%] mx-auto w-fit text-[length:3.8cqw] stage:inset-x-auto stage:left-[57%] stage:mx-0 stage:w-[38%] stage:top-[83.22%] stage:text-[length:1.72cqw] story-await motion-safe:animate-story-tagline-in">
        <p className="whitespace-nowrap text-center font-hand uppercase leading-[1.29] tracking-[0.04em] text-ink -rotate-1 [-webkit-text-stroke:0.035em_currentColor] [paint-order:stroke_fill]">
          <span className="[-webkit-box-decoration-break:clone] [box-decoration-break:clone] bg-[linear-gradient(transparent_14%,rgb(243_212_122/0.9)_14%_88%,transparent_88%)] px-[0.3em] stage:bg-none stage:px-0">
            Ceviche fresco, ideas atrevidas{" "}
            <br />y buena compañía.
          </span>
        </p>
      </div>
      <StoryTicks className="absolute left-[5.4%] top-[44.6%] w-[6.5%] stage:hidden story-await motion-safe:animate-story-tagline-in" />
      <StoryTicks flipped className="absolute left-[89.1%] top-[44.6%] w-[6.5%] stage:hidden story-await motion-safe:animate-story-tagline-in" />
    </>
  );
}
