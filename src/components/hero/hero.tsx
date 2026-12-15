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
const PINK_HALFTONE =
  "pointer-events-none absolute bg-[radial-gradient(circle,rgb(214_20_110/0.55)_2.2px,transparent_2.7px)] bg-[length:7px_7px] [mask-image:radial-gradient(closest-side,#000_55%,transparent)] stage:hidden";

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-dvh items-center overflow-hidden bg-paper-pink p-(--hero-inset) text-ink [--hero-inset:16px] stage:[--hero-inset:clamp(28px,7vmin,80px)] [--stage-h:calc(100dvh_-_2*var(--hero-inset))]"
    >
      <Image src={paper} alt="" fill sizes="100vw" placeholder="blur" loading="eager" className="-z-20 object-cover" />
      <div className="@container relative mx-auto h-(--stage-h) w-[min(100%,calc(var(--stage-h)*9/16))] stage:aspect-video stage:h-auto stage:w-[min(100%,calc(var(--stage-h)*16/9))]">
        <HeroHeader />
        <div aria-hidden="true" className={`${HALFTONE_PATCH} left-[1%] top-[30%] h-[7%] w-[10%]`} />
        <div aria-hidden="true" className={`${HALFTONE_PATCH} left-[86%] top-[24%] h-[9%] w-[11%]`} />
        <div aria-hidden="true" className={`${HALFTONE_PATCH} left-[87%] top-[9.5%] h-[4%] w-[9%]`} />
        <div aria-hidden="true" className={`${HALFTONE_PATCH} left-[25%] top-[59.5%] h-[3%] w-[14%]`} />
        <div aria-hidden="true" className={`${HALFTONE_PATCH} left-[90%] top-[64%] h-[11%] w-[9%]`} />
        <div aria-hidden="true" className={`${PINK_HALFTONE} left-[26%] top-[40%] h-[4.5%] w-[38%]`} />
        <div aria-hidden="true" className={`${PINK_HALFTONE} left-[12%] top-[48%] h-[12%] w-[76%]`} />
        <HeroHeadline />
        <div className="absolute left-[10%] top-[11%] w-[min(4.6cqw,calc(var(--stage-h)*0.0225))] motion-safe:[animation-delay:900ms] motion-safe:animate-hero-star-in stage:left-[1.5%] stage:top-[17%] stage:w-[3cqw]">
          <Star className="block w-full motion-safe:animate-hero-twinkle" />
        </div>
        <p className="absolute left-[42.5%] top-[43.5%] w-max -translate-x-1/2 -rotate-2 text-center font-hand text-[length:min(4.83cqw,calc(var(--stage-h)*0.0259))] uppercase leading-[1.08] text-ink [-webkit-text-stroke:0.045em_currentColor] motion-safe:[animation-delay:700ms] [paint-order:stroke_fill] motion-safe:animate-hero-rise stage:left-[3.4%] stage:top-[77%] stage:translate-x-0 stage:text-left stage:text-[length:2cqw]">
          <span className="block ink-worn">Frescos por fuera,</span>{" "}
          <span className="block ink-worn">calientes por dentro.</span>
          <svg
            viewBox="0 0 240 16"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
            className="absolute left-[4.2em] top-[2.3em] h-[0.3em] w-[7.35em]"
          >
            <path d="M2 9C70 5 150 3 238 2C165 9 85 14 6 16Z" className="fill-electric stage:fill-ink" />
          </svg>
        </p>
        <div className="absolute left-[16%] top-[51%] w-fit motion-safe:[animation-delay:850ms] motion-safe:animate-hero-pop stage:left-[4.6%] stage:top-[88%]">
          <div className="relative w-fit text-[length:min(9.35cqw,calc(var(--stage-h)*0.0478))] motion-safe:animate-cta-shake motion-safe:hover:animate-none stage:text-[length:2.8cqw]">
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
        <div className="absolute left-[6%] top-[14%] w-[min(21.9cqw,calc(var(--stage-h)*0.107))] sticker-halo motion-safe:[animation-delay:1100ms] motion-safe:animate-hero-star-in stage:hidden">
          <Image src={chili} alt="" sizes="25vw" className="block h-auto w-full motion-safe:[animation-delay:-2.5s] motion-safe:animate-hero-sun-sway" />
        </div>
        <div className="absolute left-[67%] top-[36.5%] w-[min(25.3cqw,calc(var(--stage-h)*0.124))] sticker-halo motion-safe:[animation-delay:1000ms] motion-safe:animate-hero-star-in stage:hidden">
          <Image src={lime} alt="" sizes="30vw" className="block h-auto w-full motion-safe:[animation-delay:-1s] motion-safe:animate-hero-sun-sway" />
        </div>
        <div className="absolute left-[87%] top-[16.5%] w-[min(5.75cqw,calc(var(--stage-h)*0.028))] motion-safe:[animation-delay:1300ms] motion-safe:animate-hero-star-in stage:hidden">
          <Star className="block w-full motion-safe:[animation-delay:-1.2s] motion-safe:animate-hero-twinkle" />
        </div>
        <div className="absolute left-[82%] top-[33%] w-[min(5.75cqw,calc(var(--stage-h)*0.028))] motion-safe:[animation-delay:1400ms] motion-safe:animate-hero-star-in stage:hidden">
          <Star className="block w-full motion-safe:[animation-delay:-2s] motion-safe:animate-hero-twinkle" />
        </div>
        <div className="absolute left-[47%] top-[4.5%] w-[min(6.9cqw,calc(var(--stage-h)*0.034))] stage:hidden">
          <ActionLines d="M6 10L24 4M8 20H28M6 30L24 36" className="block w-full motion-safe:animate-hero-boil" />
        </div>
        <div className="absolute left-[12.5%] top-[45%] w-[min(6.3cqw,calc(var(--stage-h)*0.031))] stage:hidden">
          <ActionLines d="M34 6L18 2M34 16L12 14M34 26L12 28M34 36L18 40" className="block w-full motion-safe:animate-hero-boil" />
        </div>
        <div className="absolute left-[66%] top-[38.5%] w-[min(6.9cqw,calc(var(--stage-h)*0.034))] stage:hidden">
          <ActionLines d="M8 30L4 16M18 26L20 8M28 30L36 18" className="block w-full motion-safe:animate-hero-boil" />
        </div>
        <div className="absolute left-[45%] top-[9.5%] w-[min(9.2cqw,calc(var(--stage-h)*0.045))] stage:hidden">
          <ActionLines tone="yellow" d="M8 30L4 16M20 28L20 8M32 30L36 16" className="block w-full motion-safe:animate-hero-boil" />
        </div>
        <div className="absolute left-[7%] top-[41%] w-[min(6.9cqw,calc(var(--stage-h)*0.034))] stage:hidden">
          <ActionLines tone="yellow" d="M6 6L30 16M4 20H30M6 34L30 24" className="block w-full motion-safe:animate-hero-boil" />
        </div>
        <div className="absolute left-[6%] top-[56%] w-[min(9.2cqw,calc(var(--stage-h)*0.045))] stage:hidden">
          <ActionLines tone="yellow" d="M4 8L30 16M2 22H30M4 36L30 28" className="block w-full motion-safe:animate-hero-boil" />
        </div>
        <div className="absolute left-[81%] top-[55.5%] w-[min(9.2cqw,calc(var(--stage-h)*0.045))] stage:hidden">
          <ActionLines tone="yellow" d="M36 8L10 16M38 22H10M36 36L10 28" className="block w-full motion-safe:animate-hero-boil" />
        </div>
        <Image
          src={waves}
          alt=""
          sizes="100vw"
          className="absolute inset-x-0 bottom-[3%] h-auto w-full motion-safe:[animation-delay:300ms] motion-safe:animate-hero-rise stage:hidden"
        />
        <HeroArt />
        <p className="absolute bottom-[3.5%] left-[9%] w-[82%] overflow-hidden -rotate-1 bg-butter px-[0.55em] py-[0.45em] text-center font-hand text-[length:min(3.45cqw,calc(var(--stage-h)*0.0172))] leading-none whitespace-nowrap uppercase text-ink [-webkit-text-stroke:0.035em_currentColor] [paint-order:stroke_fill] motion-safe:[animation-delay:1000ms] motion-safe:animate-hero-rise stage:hidden">
          <span className="block ink-worn">Leche de tigre / Buenos ritmos / Amigxs</span>
        </p>
      </div>
      {/* Phone poster wear: a burnt magenta edge and two folds. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5] bg-[radial-gradient(ellipse_at_50%_45%,transparent_58%,rgb(196_20_110/0.38))] mix-blend-multiply stage:hidden" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[52%] z-[5] h-[3px] bg-[linear-gradient(to_bottom,rgb(255_255_255/0.45),rgb(120_0_60/0.3))] mix-blend-soft-light stage:hidden" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 z-[5] w-[3px] bg-[linear-gradient(to_right,rgb(255_255_255/0.45),rgb(120_0_60/0.3))] mix-blend-soft-light stage:hidden" />
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none absolute inset-0 z-10 opacity-50 stage:opacity-35 mix-blend-overlay"
      />
      <PaperFrame />
    </section>
  );
}
