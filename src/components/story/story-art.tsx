import clsx from "clsx";
import Image, { type StaticImageData } from "next/image";
import citrus from "@/assets/story/layers/citrus-0.webp";
import cloudLeft from "@/assets/story/layers/cloud-left.webp";
import cloudRight from "@/assets/story/layers/cloud-right.webp";
import photo from "@/assets/story/layers/photo-0.webp";
import skyline from "@/assets/story/layers/skyline-0.webp";
import sun from "@/assets/story/layers/sun-0.webp";
import volcano from "@/assets/story/layers/volcano-0.webp";
import { StoryFish } from "./story-fish";
import { StoryWaves } from "./story-waves";

const SCENE_LABEL =
  "Collage de San Salvador: el Monumento al Divino Salvador del Mundo, el volcán, el sol, una foto del local de Hermanos de Leche, toronjas y un pez rosado con lentes de sol y pañuelo saltando entre olas";

type Layer = {
  src: StaticImageData;
  box: string;
  sizes: string;
  enter?: string;
  imageEnter?: string;
};

// Boxes are percent of the 1080x882 scene; paint order is clouds, sun, volcano, skyline, waves, photo, fish, citrus.
// enter runs once on the wrapper when the section is uncovered; the sun's entrance sits on the image so it rises behind the clipped horizon.
const BACK_LAYERS: readonly Layer[] = [
  { src: cloudLeft, box: "left-[6.5%] top-[3.5%] w-[25%]", sizes: "(min-width: 64rem) 16vw, 25vw", enter: "story-await motion-safe:animate-story-cloud-left-in" },
  { src: cloudRight, box: "left-[74.8%] top-[4.6%] w-[22%]", sizes: "(min-width: 64rem) 14vw, 22vw", enter: "story-await motion-safe:animate-story-cloud-right-in" },
  { src: sun, box: "left-[35.2%] top-[-3.82%] w-[37.76%] [clip-path:inset(0_0_50.4%_0)]", sizes: "(min-width: 64rem) 24vw, 38vw", imageEnter: "story-await motion-safe:animate-story-sun-in" },
  { src: volcano, box: "left-[50.3%] top-[5.63%] w-[39.9%]", sizes: "(min-width: 64rem) 25vw, 40vw", enter: "story-await motion-safe:animate-story-volcano-in" },
  { src: skyline, box: "left-[2.5%] top-[3.31%] w-[48.4%] [mask-image:linear-gradient(to_right,transparent,#000_9%)]", sizes: "(min-width: 64rem) 31vw, 49vw", enter: "story-await motion-safe:animate-story-skyline-in" },
];
const PHOTO_LAYER: Layer = { src: photo, box: "left-[3.5%] top-[26.95%] w-[37.9%]", sizes: "(min-width: 64rem) 24vw, 38vw", enter: "story-await motion-safe:animate-story-photo-in" };
const CITRUS_LAYER: Layer = { src: citrus, box: "left-[20.4%] top-[61.56%] w-[35.4%]", sizes: "(min-width: 64rem) 23vw, 36vw", enter: "story-await motion-safe:animate-story-citrus-in" };

function StoryLayer({ layer }: { layer: Layer }) {
  return (
    <div className={clsx("absolute", layer.box, layer.enter)}>
      <Image src={layer.src} alt="" sizes={layer.sizes} className={clsx("block h-auto w-full max-w-none", layer.imageEnter)} />
    </div>
  );
}

export function StoryArt() {
  return (
    <div
      role="img"
      aria-label={SCENE_LABEL}
      className="relative -z-10 -mx-[5.3cqw] mt-[13.25cqw] aspect-[1080/882] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_16%)] lg:absolute lg:inset-y-0 lg:left-0 lg:m-0 lg:aspect-auto lg:w-[62.68%] lg:overflow-visible lg:[mask-image:none]"
    >
      {BACK_LAYERS.map((layer) => (
        <StoryLayer key={layer.src.src} layer={layer} />
      ))}
      {/* Only the bottom-left corner: the band is drawn at twice the box width so the curls read large, clipped at the box and faded out on the right. On wide screens it bleeds under the torn frame on the left and bottom. The band rolls (frames), heaves and drifts left only, so its right side never runs out. */}
      <div className="absolute bottom-0 left-0 w-[55%] overflow-hidden [mask-image:linear-gradient(to_right,#000_78%,transparent)] story-await motion-safe:animate-story-waves-in lg:[--bleed-x:max(var(--paper-inset),calc((100vw-(100svh-2*var(--paper-inset))*1723/882)/2))] lg:bottom-[calc(-1*var(--paper-inset)-4px)] lg:left-[calc(-1*var(--bleed-x)-1%)] lg:w-[calc(52%+var(--bleed-x)+1%)]">
        <div className="w-[200%] motion-safe:animate-story-wave-drift">
          <StoryWaves sizes="(min-width: 64rem) 66vw, 110vw" />
        </div>
      </div>
      <StoryLayer layer={PHOTO_LAYER} />
      <div className="absolute left-[44.9%] top-[22.4%] w-[45.7%] story-await motion-safe:animate-story-fish-in">
        <StoryFish sizes="(min-width: 64rem) 29vw, 46vw" />
      </div>
      <StoryLayer layer={CITRUS_LAYER} />
    </div>
  );
}
