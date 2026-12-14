const BURST_POINTS =
  "5.3,4.1 76,22 92.9,4.8 124.1,23.8 149.5,0.3 173.5,23.8 191.1,3.8 224.8,23.6 242.4,5.6 274.5,22.3 294.4,8.8 318,21.4 341.5,1.3 367.4,23.1 399.7,1.6 418.6,22.3 487.5,5.6 450.2,54 494.5,74.3 450.6,111.6 492.2,141.5 450,173.2 487.9,198.1 450.7,232 490.3,281 418.6,263.6 387.5,281.4 368.4,264.9 351.9,284.2 322.3,262.5 296.4,287.6 272.8,264.3 246,280.1 221.7,264.1 196.7,282.8 173.6,264.5 141.6,283.7 125.9,262.2 96.9,282.2 76,265 8.8,283 44.8,232 0.2,198.7 45.5,172.4 0.5,151.2 45.6,114.9 3.5,89.1 43.4,54";

export function HeroHeadline() {
  return (
    <div className="absolute left-[18%] top-[14.5%] w-fit -rotate-[4.5deg] scale-y-112 -skew-x-13 text-[length:min(17.85cqw,calc(var(--stage-h)*0.0956))] stage:left-[4.4%] stage:top-[22.4%] stage:scale-y-140 stage:text-[length:8.7cqw]">
      <svg
        viewBox="0 0 495 288"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
        className="absolute left-[-0.42em] top-[-0.28em] h-[2.45em] w-[4.6em] stage:left-[-0.52em] stage:h-[2.88em] stage:w-[4.95em] overflow-visible ink-worn-heavy motion-safe:[animation-delay:150ms] motion-safe:animate-hero-burst"
      >
        <defs>
          <filter id="hero-burst-ink" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={4} result="warp" />
            <feDisplacementMap in="SourceGraphic" in2="warp" scale={7} xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <pattern id="hero-burst-dots" width="7" height="7" patternUnits="userSpaceOnUse">
            <circle cx="3.5" cy="3.5" r="1.4" className="fill-ink" />
          </pattern>
          <radialGradient id="hero-burst-fade" cx="50%" cy="50%" r="60%">
            <stop offset="55%" stopColor="#fff" stopOpacity={0} />
            <stop offset="100%" stopColor="#fff" stopOpacity={1} />
          </radialGradient>
          <mask id="hero-burst-edge">
            <rect width="495" height="288" fill="url(#hero-burst-fade)" />
          </mask>
        </defs>
        <g filter="url(#hero-burst-ink)" className="origin-center [transform-box:fill-box] motion-safe:animate-hero-boil">
          <polygon points={BURST_POINTS} className="fill-electric" />
          <polygon points={BURST_POINTS} fill="url(#hero-burst-dots)" mask="url(#hero-burst-edge)" opacity={0.28} />
        </g>
      </svg>
      <h1
        id="hero-title"
        className="relative font-display font-normal uppercase leading-[0.92] text-paper ink-worn [-webkit-text-stroke:0.03em_var(--color-paper)] [paint-order:stroke_fill] title-depth"
      >
        <span className="block pl-[0.12em] motion-safe:[animation-delay:330ms] motion-safe:animate-hero-slam">Ceviches</span>{" "}
        <span className="block motion-safe:[animation-delay:430ms] motion-safe:animate-hero-slam">atrevidos</span>
      </h1>
      <svg
        viewBox="0 0 310 57"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
        className="absolute left-[0.4em] top-[1.77em] h-[0.57em] w-[3.1em] motion-safe:[animation-delay:750ms] motion-safe:animate-hero-swipe"
      >
        <path d="M12 23C100 24 210 14.5 300 1C304 1 305 7 300 7C210 25.5 100 36 12 37C5 37 5 23 12 23Z" className="fill-paper" />
        <path d="M6 46C70 45 140 39.5 190 34.5C194 34.5 195 41.5 190 41.5C140 48.5 70 55 6 56C0 56 0 46 6 46Z" className="fill-paper" />
      </svg>
    </div>
  );
}
