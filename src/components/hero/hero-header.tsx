import Image from "next/image";
import Link from "next/link";
import wordmark from "@/assets/hero/wordmark.webp";
import { STAGE_MEDIA } from "./stage-media";

export function HeroHeader() {
  return (
    <header className="absolute inset-x-0 top-[1.6%] z-[2] stage:top-0">
      <Link
        href="/"
        aria-label="Hermanos de Leche, inicio"
        className="absolute left-[12%] top-[3.5%] w-[min(36.8cqw,calc(var(--stage-h)*0.18))] -rotate-2 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-ink motion-safe:animate-hero-drop stage:left-[4.2%] stage:top-[0.7cqw] stage:w-[16cqw]"
      >
        <Image src={wordmark} alt="" loading="eager" sizes={`${STAGE_MEDIA} 17vw, 48vw`} className="block h-auto w-full" />
      </Link>
      <div className="absolute right-[11%] top-[4.5%] w-fit -rotate-3 font-hand text-[length:min(3.5cqw,calc(var(--stage-h)*0.0172))] uppercase leading-[1.1] text-ink motion-safe:[animation-delay:160ms] [filter:drop-shadow(0.18em_0.2em_0_var(--color-ink))] motion-safe:animate-hero-drop stage:right-[2.4%] stage:top-[1.1cqw] stage:text-[length:max(11px,1.6cqw)]">
        <p className="ticket-notch flex items-stretch bg-butter outline-[0.07em] -outline-offset-[0.28em] outline-ink">
          <span className="block border-r-[0.09em] border-dashed border-ink py-[0.62em] pr-[0.75em] pl-[1.05em] [-webkit-text-stroke:0.035em_currentColor] [paint-order:stroke_fill]">
            <span className="block ink-worn">San Salvador,</span>{" "}
            <span className="block ink-worn">El Salvador.</span>
          </span>
          <span
            aria-hidden="true"
            className="flex rotate-180 items-center justify-center py-[0.5em] pr-[0.45em] pl-[0.7em] font-nav text-[0.6em] font-semibold tracking-[0.12em] [writing-mode:vertical-rl]"
          >
            Est. 2024
          </span>
        </p>
      </div>
    </header>
  );
}
