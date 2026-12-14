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

// Boxes are percent of the art box: the 811x856 portrait scene below lg, the 1080x882 scene from lg; paint order is clouds, sun, volcano, skyline, waves, photo, fish, citrus.
// enter runs once on the wrapper when the section is uncovered; the sun's entrance sits on the image so it rises behind the clipped horizon.
const BACK_LAYERS: readonly Layer[] = [
  { src: cloudLeft, box: "left-[3.3%] top-[1%] w-[23.9%] lg:left-[6.5%] lg:top-[3.5%] lg:w-[25%]", sizes: "(min-width: 64rem) 16vw, 24vw", enter: "story-await motion-safe:animate-story-cloud-left-in" },
  { src: cloudRight, box: "left-[79.3%] top-[3.1%] w-[19.6%] lg:left-[74.8%] lg:top-[4.6%] lg:w-[22%]", sizes: "(min-width: 64rem) 14vw, 20vw", enter: "story-await motion-safe:animate-story-cloud-right-in" },
  { src: sun, box: "left-[39.1%] top-[1%] w-[29.3%] lg:left-[35.2%] lg:top-[-3.82%] lg:w-[37.76%] [clip-path:inset(0_0_50.4%_0)]", sizes: "(min-width: 64rem) 24vw, 30vw", imageEnter: "story-await motion-safe:animate-story-sun-in" },
  { src: volcano, box: "left-[52.2%] top-[8.3%] w-[46.7%] lg:left-[50.3%] lg:top-[5.63%] lg:w-[39.9%]", sizes: "(min-width: 64rem) 25vw, 47vw", enter: "story-await motion-safe:animate-story-volcano-in" },
  { src: skyline, box: "left-[1.1%] top-[2.1%] w-[54.3%] lg:left-[2.5%] lg:top-[3.31%] lg:w-[48.4%] [mask-image:linear-gradient(to_right,transparent,#000_9%)]", sizes: "(min-width: 64rem) 31vw, 55vw", enter: "story-await motion-safe:animate-story-skyline-in" },
];
const PHOTO_LAYER: Layer = { src: photo, box: "left-0 top-[24%] w-[46.7%] lg:left-[3.5%] lg:top-[26.95%] lg:w-[37.9%]", sizes: "(min-width: 64rem) 24vw, 47vw", enter: "story-await motion-safe:animate-story-photo-in" };
const CITRUS_LAYER: Layer = { src: citrus, box: "left-[21.7%] top-[59.4%] w-[39.1%] lg:left-[20.4%] lg:top-[61.56%] lg:w-[35.4%]", sizes: "(min-width: 64rem) 23vw, 40vw", enter: "story-await motion-safe:animate-story-citrus-in" };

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
      className="absolute inset-x-0 top-[50.3%] bottom-0 -z-10 overflow-hidden lg:inset-y-0 lg:left-0 lg:right-auto lg:w-[62.68%] lg:overflow-visible"
    >
      {BACK_LAYERS.map((layer) => (
        <StoryLayer key={layer.src.src} layer={layer} />
      ))}
      {/* Below lg the band runs across the full bottom; from lg only the bottom-left corner: the band is drawn at twice the box width so the curls read large, clipped at the box and faded out on the right. On wide screens it bleeds under the torn frame on the left and bottom. The band rolls (frames), heaves and drifts left only, so its right side never runs out. */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden lg:[mask-image:linear-gradient(to_right,#000_78%,transparent)] story-await motion-safe:animate-story-waves-in lg:[--bleed-x:max(var(--paper-inset),calc((100vw-(100svh-2*var(--paper-inset))*1723/882)/2))] lg:bottom-[calc(-1*var(--paper-inset)-4px)] lg:left-[calc(-1*var(--bleed-x)-1%)] lg:w-[calc(52%+var(--bleed-x)+1%)]">
        <div className="w-[120%] lg:w-[200%] motion-safe:animate-story-wave-drift">
          <StoryWaves sizes="(min-width: 64rem) 66vw, 120vw" />
        </div>
      </div>
      <StoryLayer layer={PHOTO_LAYER} />
      <div className="absolute left-[44.6%] top-[21.9%] w-[54.3%] lg:left-[44.9%] lg:top-[22.4%] lg:w-[45.7%] story-await motion-safe:animate-story-fish-in">
        <StoryFish sizes="(min-width: 64rem) 29vw, 55vw" />
      </div>
      <StoryLayer layer={CITRUS_LAYER} />
    </div>
  );
}
