import Image from "next/image";
import chili from "@/assets/hero/chili.webp";
import lime from "@/assets/hero/lime.webp";
import paper from "@/assets/hero/paper.webp";
import waves from "@/assets/hero/waves.webp";
import { PaperFrame } from "@/components/motion/paper-frame";
import { ActionLines } from "./action-lines";
import { HeroArt } from "./hero-art";
import { HeroHeader } from "./hero-header";
import { HeroHeadline } from "./hero-headline";
import { Star } from "./star";

const HALFTONE_PATCH =
  "pointer-events-none absolute bg-[radial-gradient(circle,rgb(20_20_20/0.85)_1.6px,transparent_2.1px)] bg-[length:6px_6px] [mask-image:radial-gradient(closest-side,#000_55%,transparent)] stage:hidden";

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh items-center overflow-hidden bg-paper-pink p-(--hero-inset) text-ink [--hero-inset:clamp(28px,7vmin,80px)] [--stage-h:calc(100svh_-_2*var(--hero-inset))]"
    >
      <Image src={paper} alt="" fill sizes="100vw" placeholder="blur" loading="eager" className="-z-20 object-cover" />
      <div className="@container relative mx-auto h-(--stage-h) w-[min(100%,calc(var(--stage-h)*9/16))] stage:aspect-video stage:h-auto stage:w-[min(100%,calc(var(--stage-h)*16/9))]">
        <HeroHeader />
        <HeroHeadline />
        <div className="absolute left-[5%] top-[22cqw] w-[6cqw] motion-safe:[animation-delay:900ms] motion-safe:animate-hero-star-in stage:left-[1.5%] stage:top-[17%] stage:w-[3cqw]">
          <Star className="block w-full motion-safe:animate-hero-twinkle" />
        </div>
        <p className="absolute left-[47%] top-[calc(50%-11.6cqw)] w-max -translate-x-1/2 -rotate-2 text-center font-hand text-[length:4.55cqw] uppercase leading-[1.08] text-ink [-webkit-text-stroke:0.045em_currentColor] motion-safe:[animation-delay:700ms] [paint-order:stroke_fill] motion-safe:animate-hero-rise stage:left-[3.4%] stage:top-[77%] stage:translate-x-0 stage:text-left stage:text-[length:2cqw]">
          <span className="block ink-worn">Frescos por fuera,</span>{" "}
          <span className="block ink-worn">calientes por dentro.</span>
          <svg
            viewBox="0 0 240 16"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
            className="absolute left-[4.2em] top-[2.3em] h-[0.3em] w-[7.35em]"
          >
            <path d="M2 9C70 5 150 3 238 2C165 9 85 14 6 16Z" className="fill-ink" />
          </svg>
        </p>
        <div className="absolute left-[18.5%] top-[calc(50%+1.8cqw)] w-fit motion-safe:[animation-delay:850ms] motion-safe:animate-hero-pop stage:left-[4.6%] stage:top-[88%]">
          <div className="relative w-fit text-[length:7.6cqw] motion-safe:animate-cta-shake motion-safe:hover:animate-none stage:text-[length:2.8cqw]">
            <svg
              viewBox="0 0 40 40"
              aria-hidden="true"
              focusable="false"
              className="pointer-events-none absolute -top-[1.05em] -right-[1em] h-[1.3em] w-[1.3em] origin-bottom-left overflow-visible opacity-0 motion-safe:animate-cta-lines"
            >
              <path d="M6 26V12M14 28L26 16M16 36H30" className="fill-none stroke-ink" strokeWidth={4} strokeLinecap="round" />
            </svg>
            <svg
              viewBox="0 0 40 40"
              aria-hidden="true"
              focusable="false"
              className="pointer-events-none absolute top-[0.1em] -left-[1.15em] h-[1.3em] w-[1.3em] origin-right overflow-visible opacity-0 motion-safe:animate-cta-lines"
            >
              <path d="M28 12L16 6M26 20H10M28 28L16 34" className="fill-none stroke-ink" strokeWidth={4} strokeLinecap="round" />
            </svg>
            <a
              href="#menu"
              className="inline-flex -rotate-2 -skew-x-10 items-center gap-[0.3em] border-[0.07em] border-ink bg-butter px-[0.85em] py-[0.32em] font-hand uppercase leading-none text-ink shadow-[0.36em_0.34em_0_0_var(--color-ink)] transition-[translate,box-shadow] duration-150 ease-out hover:translate-x-[0.18em] hover:translate-y-[0.17em] hover:shadow-[0.18em_0.17em_0_0_var(--color-ink)] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-ink motion-safe:hover:animate-hero-wiggle stage:border-0 stage:bg-paper stage:motion-safe:animate-cta-flash motion-reduce:transition-none"
            >
              <span className="-mt-[0.3em] pt-[0.3em] ink-worn [-webkit-text-stroke:0.035em_currentColor] [paint-order:stroke_fill]">Ver menú</span>
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="h-[0.8em] w-[0.8em] motion-safe:animate-cta-nudge">
                <path
                  d="M5 19L19 5M8 5H19V16"
                  className="fill-none stroke-ink"
                  strokeWidth={3.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
        {/* Portrait-only stickers: the narrow layout leaves gaps that the wide stage fills with the art. */}
        <div className="absolute left-[2%] top-[27.6cqw] w-[20cqw] sticker-halo motion-safe:[animation-delay:1100ms] motion-safe:animate-hero-star-in stage:hidden">
          <Image src={chili} alt="" sizes="25vw" className="block h-auto w-full motion-safe:[animation-delay:-2.5s] motion-safe:animate-hero-sun-sway" />
        </div>
        <div className="absolute left-[65%] top-[calc(50%-14.2cqw)] w-[30cqw] sticker-halo motion-safe:[animation-delay:1000ms] motion-safe:animate-hero-star-in stage:hidden">
          <Image src={lime} alt="" sizes="30vw" className="block h-auto w-full motion-safe:[animation-delay:-1s] motion-safe:animate-hero-sun-sway" />
        </div>
        <div className="absolute left-[90%] top-[28.4cqw] w-[6.5cqw] motion-safe:[animation-delay:1300ms] motion-safe:animate-hero-star-in stage:hidden">
          <Star className="block w-full motion-safe:[animation-delay:-1.2s] motion-safe:animate-hero-twinkle" />
        </div>
        <div className="absolute left-[91%] top-[61cqw] w-[5cqw] motion-safe:[animation-delay:1400ms] motion-safe:animate-hero-star-in stage:hidden">
          <Star className="block w-full motion-safe:[animation-delay:-2s] motion-safe:animate-hero-twinkle" />
        </div>
        <div className="absolute left-[47.5%] top-[6cqw] w-[7cqw] stage:hidden">
          <ActionLines d="M6 10L24 4M8 20H28M6 30L24 36" className="block w-full motion-safe:animate-hero-boil" />
        </div>
        <div className="absolute left-[10%] top-[calc(50%-10.7cqw)] w-[8cqw] stage:hidden">
          <ActionLines d="M34 6L18 2M34 16L12 14M34 26L12 28M34 36L18 40" className="block w-full motion-safe:animate-hero-boil" />
        </div>
        <div className="absolute left-[74%] top-[calc(50%-21.3cqw)] w-[8cqw] stage:hidden">
          <ActionLines d="M8 30L4 16M18 26L20 8M28 30L36 18" className="block w-full motion-safe:animate-hero-boil" />
        </div>
        <div aria-hidden="true" className={`${HALFTONE_PATCH} left-[80%] top-[17.8cqw] h-[11cqw] w-[22%]`} />
        <div aria-hidden="true" className={`${HALFTONE_PATCH} -left-[2%] top-[calc(50%+3.5cqw)] h-[18cqw] w-[9%]`} />
        <div aria-hidden="true" className={`${HALFTONE_PATCH} left-[92%] top-[calc(50%-14.2cqw)] h-[14cqw] w-[9%]`} />
        <Image
          src={waves}
          alt=""
          sizes="100vw"
          className="absolute inset-x-0 bottom-[6cqw] h-auto w-full motion-safe:[animation-delay:300ms] motion-safe:animate-hero-rise stage:hidden"
        />
        <HeroArt />
        <div className="absolute bottom-[2.4cqw] left-[3.5%] w-[6cqw] stage:hidden">
          <ActionLines d="M34 8L14 4M34 20H8M34 32L14 36" className="block w-full motion-safe:animate-hero-boil" />
        </div>
        <p className="absolute bottom-[3cqw] left-[10%] w-[80%] -rotate-1 bg-butter px-[0.6em] py-[0.45em] text-center font-hand text-[length:3.9cqw] leading-none whitespace-nowrap uppercase text-ink [-webkit-text-stroke:0.035em_currentColor] [paint-order:stroke_fill] motion-safe:[animation-delay:1000ms] motion-safe:animate-hero-rise stage:hidden">
          <span className="block ink-worn">Leche de tigre / Buenos ritmos / Amigxs</span>
        </p>
        <div className="absolute bottom-[2.4cqw] left-[90.5%] w-[6cqw] stage:hidden">
          <ActionLines d="M6 8L26 4M6 20H32M6 32L26 36" className="block w-full motion-safe:animate-hero-boil" />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none absolute inset-0 z-10 opacity-35 mix-blend-overlay"
      />
      <PaperFrame />
    </section>
  );
}
