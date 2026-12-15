import { Star } from "@/components/hero/star";
import { StoryTicks } from "./story-ticks";

const PINK_BURST_POINTS =
  "7,46 55,91 56,97 51,103 8,114 40,143 41,150 0,180 47,193 48,200 31,236 78,227 89,231 81,273 144,245 152,251 159,285 249,247 279,277 324,250 369,284 420,258 474,288 492,264 500,260 569,293 581,257 590,257 645,280 638,244 642,234 712,233 678,199 675,190 720,156 678,141 674,132 718,88 665,88 656,81 679,35 581,79 573,74 569,63 538,76 523,60 501,68 493,63 492,56 460,67 446,58 421,63 400,43 352,58 330,36 287,50 270,39 251,36 217,54 174,28 147,35 134,44 52,0 73,42 73,51 63,55";

const UNDERLINE_PATH = "M4 33C60 16 150 6 250 6C300 6 350 9 380 12C384 13 384 19 380 19C340 17 300 15 250 16C160 17 70 30 10 44C2 46 -2 36 4 33Z";

const SWASH_PATH = "M2 23C30 6 160 -2 268 10C312 15 348 27 368 37C372 40 369 45 364 44C342 38 308 31 266 27C170 17 62 24 16 35C5 38 -1 28 2 23Z";

export function StoryHeadline() {
  return (
    <>
      <p className="absolute inset-x-0 top-[1.6%] mx-auto my-0 w-fit font-hand text-[length:7cqw] uppercase text-ink stage:inset-x-auto stage:left-[64%] stage:top-[7%] stage:mx-0 stage:text-[length:2.73cqw] story-await motion-safe:animate-story-eyebrow-in">
        <span className="relative block origin-center -rotate-3 leading-[1.13] [-webkit-text-stroke:0.045em_currentColor] [paint-order:stroke_fill]">
          <span className="block whitespace-nowrap">Nuestra historia</span>
          <svg viewBox="0 0 385 45" preserveAspectRatio="none" aria-hidden="true" focusable="false" className="absolute left-[1.9em] top-[1.15em] h-[0.45em] w-[5.8em] overflow-visible">
            <path d={UNDERLINE_PATH} className="fill-ink" />
          </svg>
        </span>
      </p>
      <StoryTicks className="absolute left-[5.5%] top-[3.1%] w-[7.6%] stage:hidden story-await motion-safe:animate-story-eyebrow-in" />
      <StoryTicks flipped className="absolute left-[86%] top-[2.1%] w-[7.6%] stage:hidden story-await motion-safe:animate-story-eyebrow-in" />
      <div aria-hidden="true" className="absolute left-[6.5%] top-[12.4%] w-[6.5%] stage:hidden">
        <Star className="block w-full motion-safe:animate-hero-twinkle" />
      </div>
      <div aria-hidden="true" className="absolute left-[83.7%] top-[26.5%] z-20 w-[5.4%] stage:hidden">
        <Star className="block w-full motion-safe:animate-hero-twinkle [animation-delay:-1.2s]" />
      </div>
      <h2 id="story-title" className="m-0 font-brush font-normal uppercase leading-[0.9]">
        <span className="absolute inset-x-0 top-[8.2%] z-10 mx-auto block w-fit text-[length:23.5cqw] text-ink stage:inset-x-auto stage:left-[64.13%] stage:top-[20.66%] stage:m-0 stage:text-[length:10.27cqw] story-await motion-safe:animate-story-del-mar-in">
          <span className="block origin-[0_0.801em] rotate-[3.5deg] scale-x-[1.02] ink-worn [-webkit-text-stroke:0.025em_currentColor] [paint-order:stroke_fill]">
            Del mar
          </span>
        </span>{" "}
        <span className="absolute inset-x-0 top-[17%] mx-auto block w-fit text-[length:22.5cqw] text-cream stage:inset-x-auto stage:left-[61.23%] stage:top-[39.16%] stage:m-0 stage:text-[length:10.62cqw] story-await motion-safe:animate-story-barrio-in">
          <svg viewBox="0 0 721 294" preserveAspectRatio="none" aria-hidden="true" focusable="false" className="absolute left-[-0.3716em] top-[-0.2481em] h-[1.6066em] w-[3.9399em] overflow-visible ink-worn-heavy">
            <defs>
              <filter id="story-burst-ink" x="-5%" y="-5%" width="110%" height="110%">
                <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={9} result="warp" />
                <feDisplacementMap in="SourceGraphic" in2="warp" scale={7} xChannelSelector="R" yChannelSelector="G" />
              </filter>
              <pattern id="story-burst-dots" width="7" height="7" patternUnits="userSpaceOnUse">
                <circle cx="3.5" cy="3.5" r="1.4" className="fill-ink" />
              </pattern>
              <radialGradient id="story-burst-fade" cx="50%" cy="50%" r="60%">
                <stop offset="55%" stopColor="#fff" stopOpacity={0} />
                <stop offset="100%" stopColor="#fff" stopOpacity={1} />
              </radialGradient>
              <mask id="story-burst-edge">
                <rect width="721" height="294" fill="url(#story-burst-fade)" />
              </mask>
            </defs>
            <g filter="url(#story-burst-ink)" className="origin-center [transform-box:fill-box] motion-safe:animate-hero-boil">
              <polygon points={PINK_BURST_POINTS} className="fill-hot-pink" />
              <polygon points={PINK_BURST_POINTS} fill="url(#story-burst-dots)" mask="url(#story-burst-edge)" opacity={0.28} />
            </g>
          </svg>
          <span className="relative block origin-[0_0.801em] rotate-[3.25deg] scale-x-[0.9] [-webkit-text-stroke:0.032em_currentColor] [paint-order:stroke_fill] ink-worn title-depth">
            al barrio.
          </span>
          <svg viewBox="0 0 372 48" preserveAspectRatio="none" aria-hidden="true" focusable="false" className="absolute left-[0.5191em] top-[0.8885em] h-[0.2623em] w-[2.0328em] overflow-visible">
            <path d={SWASH_PATH} className="fill-cream" />
          </svg>
        </span>
      </h2>
    </>
  );
}
