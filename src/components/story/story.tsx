import { PaperFrame } from "@/components/motion/paper-frame";
import { StoryArt } from "./story-art";
import { StoryCopy } from "./story-copy";
import { StoryHeadline } from "./story-headline";
import { StoryPaper } from "./story-paper";

export function Story() {
  return (
    <section id="la-casa" aria-labelledby="story-title" className="relative isolate flex flex-col justify-center overflow-hidden bg-paper p-(--paper-inset) text-ink [--paper-inset:clamp(28px,7vmin,80px)]">
      <StoryPaper />
      {/* Fit the 811×1722 or 1723×882 composition within the available paper. */}
      <div className="mx-auto w-[min(100%,calc((100dvh_-_2*var(--paper-inset))*811/1722))] stage:w-[min(100%,calc((100dvh_-_2*var(--paper-inset))*1723/882))]">
        <div className="@container relative h-[calc(100dvh-2*var(--paper-inset))] w-full stage:h-auto stage:aspect-[1723/882]">
          {/* WaveWipe marks this block with data-inview when the water starts draining, so the entrances play while the section is uncovered. */}
          <div data-wipe-reveal>
            <StoryHeadline />
            <StoryCopy />
            <StoryArt />
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="paper-grain pointer-events-none absolute inset-0 z-10 opacity-45 mix-blend-overlay" />
      <PaperFrame tone="pink" still />
    </section>
  );
}
