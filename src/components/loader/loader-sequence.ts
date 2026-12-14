import type { StaticImageData } from "next/image";
import ola1 from "@/assets/loader/s1-ola/f1.webp";
import ola2 from "@/assets/loader/s1-ola/f2.webp";
import ola3 from "@/assets/loader/s1-ola/f3.webp";
import ola4 from "@/assets/loader/s1-ola/f4.webp";
import ola5 from "@/assets/loader/s1-ola/f5.webp";
import ola6 from "@/assets/loader/s1-ola/f6.webp";
import tinta1 from "@/assets/loader/s2-tinta/f1.webp";
import tinta2 from "@/assets/loader/s2-tinta/f2.webp";
import tinta3 from "@/assets/loader/s2-tinta/f3.webp";
import tinta4 from "@/assets/loader/s2-tinta/f4.webp";
import tinta5 from "@/assets/loader/s2-tinta/f5.webp";
import tinta6 from "@/assets/loader/s2-tinta/f6.webp";
import collage1 from "@/assets/loader/s3-collage/f1.webp";
import collage2 from "@/assets/loader/s3-collage/f2.webp";
import collage3 from "@/assets/loader/s3-collage/f3.webp";
import collage4 from "@/assets/loader/s3-collage/f4.webp";
import collage5 from "@/assets/loader/s3-collage/f5.webp";
import collage6 from "@/assets/loader/s3-collage/f6.webp";
import hdl1 from "@/assets/loader/s4-hdl/f1.webp";
import hdl2 from "@/assets/loader/s4-hdl/f2.webp";
import hdl3 from "@/assets/loader/s4-hdl/f3.webp";
import hdl4 from "@/assets/loader/s4-hdl/f4.webp";
import hdl5 from "@/assets/loader/s4-hdl/f5.webp";
import hdl6 from "@/assets/loader/s4-hdl/f6.webp";
import papel1 from "@/assets/loader/s5-papel/f1.webp";
import papel2 from "@/assets/loader/s5-papel/f2.webp";
import papel3 from "@/assets/loader/s5-papel/f3.webp";
import papel4 from "@/assets/loader/s5-papel/f4.webp";
import papel5 from "@/assets/loader/s5-papel/f5.webp";
import papel6 from "@/assets/loader/s5-papel/f6.webp";
import crayon1 from "@/assets/loader/s6-crayon/f1.webp";
import crayon2 from "@/assets/loader/s6-crayon/f2.webp";
import crayon3 from "@/assets/loader/s6-crayon/f3.webp";
import crayon4 from "@/assets/loader/s6-crayon/f4.webp";
import crayon5 from "@/assets/loader/s6-crayon/f5.webp";
import crayon6 from "@/assets/loader/s6-crayon/f6.webp";
import olaLand from "@/assets/loader/bg/ola-land.webp";
import olaPort from "@/assets/loader/bg/ola-port.webp";
import tintaLand from "@/assets/loader/bg/tinta-land.webp";
import tintaPort from "@/assets/loader/bg/tinta-port.webp";
import collageLand from "@/assets/loader/bg/collage-land.webp";
import collagePort from "@/assets/loader/bg/collage-port.webp";
import hdlLand from "@/assets/loader/bg/hdl-land.webp";
import hdlPort from "@/assets/loader/bg/hdl-port.webp";
import papelLand from "@/assets/loader/bg/papel-land.webp";
import papelPort from "@/assets/loader/bg/papel-port.webp";
import crayonLand from "@/assets/loader/bg/crayon-land.webp";
import crayonPort from "@/assets/loader/bg/crayon-port.webp";
import olaDecor1 from "@/assets/loader/decor/ola-1.webp";
import olaDecor2 from "@/assets/loader/decor/ola-2.webp";
import olaDecor3 from "@/assets/loader/decor/ola-3.webp";
import olaDecor4 from "@/assets/loader/decor/ola-4.webp";
import olaDecor5 from "@/assets/loader/decor/ola-5.webp";
import olaDecor6 from "@/assets/loader/decor/ola-6.webp";
import tintaDecor1 from "@/assets/loader/decor/tinta-1.webp";
import tintaDecor2 from "@/assets/loader/decor/tinta-2.webp";
import tintaDecor3 from "@/assets/loader/decor/tinta-3.webp";
import tintaDecor4 from "@/assets/loader/decor/tinta-4.webp";
import tintaDecor5 from "@/assets/loader/decor/tinta-5.webp";
import tintaDecor6 from "@/assets/loader/decor/tinta-6.webp";
import collageDecor1 from "@/assets/loader/decor/collage-1.webp";
import collageDecor2 from "@/assets/loader/decor/collage-2.webp";
import collageDecor3 from "@/assets/loader/decor/collage-3.webp";
import collageDecor4 from "@/assets/loader/decor/collage-4.webp";
import collageDecor5 from "@/assets/loader/decor/collage-5.webp";
import collageDecor6 from "@/assets/loader/decor/collage-6.webp";
import hdlDecor1 from "@/assets/loader/decor/hdl-1.webp";
import hdlDecor2 from "@/assets/loader/decor/hdl-2.webp";
import hdlDecor3 from "@/assets/loader/decor/hdl-3.webp";
import hdlDecor4 from "@/assets/loader/decor/hdl-4.webp";
import hdlDecor5 from "@/assets/loader/decor/hdl-5.webp";
import hdlDecor6 from "@/assets/loader/decor/hdl-6.webp";
import crayonDecor1 from "@/assets/loader/decor/crayon-1.webp";
import crayonDecor2 from "@/assets/loader/decor/crayon-2.webp";
import crayonDecor3 from "@/assets/loader/decor/crayon-3.webp";
import crayonDecor4 from "@/assets/loader/decor/crayon-4.webp";
import crayonDecor5 from "@/assets/loader/decor/crayon-5.webp";
import crayonDecor6 from "@/assets/loader/decor/crayon-6.webp";

export type LoaderScene = "ola" | "tinta" | "collage" | "hdl" | "papel" | "crayon";

export type LoaderBackdropImages = { land: StaticImageData; port: StaticImageData };

export type LoaderDecorMotion = "spin" | "wiggle" | "float" | "twinkle" | "swim";

export type LoaderDecorItem = { image: StaticImageData; motion: LoaderDecorMotion };

export type LoaderFrame = {
  image: StaticImageData;
  background: string;
  ms: number;
  scene: LoaderScene;
  sceneFrame: number;
};

// The last frame of every scene stays a little longer so the finished bowl reads before the next scene cuts in.
const LAST_FRAME_HOLD = 1.5;

function scene(name: LoaderScene, images: readonly StaticImageData[], frameMs: number, background: string | readonly string[]): LoaderFrame[] {
  return images.map((image, index) => ({
    image,
    background: typeof background === "string" ? background : background[index],
    ms: index === images.length - 1 ? frameMs * LAST_FRAME_HOLD : frameMs,
    scene: name,
    sceneFrame: index + 1,
  }));
}

// Frame times and background colours come from the owner's reference GIFs (.agents/refs/loader-gifs/).
export const LOADER_FRAMES: readonly LoaderFrame[] = [
  ...scene("ola", [ola1, ola2, ola3, ola4, ola5, ola6], 150, "#0B2B16"),
  ...scene("tinta", [tinta1, tinta2, tinta3, tinta4, tinta5, tinta6], 125, "#F7F0E8"),
  ...scene("collage", [collage1, collage2, collage3, collage4, collage5, collage6], 130, "#DA0C4D"),
  ...scene("hdl", [hdl1, hdl2, hdl3, hdl4, hdl5, hdl6], 210, "#F8EAD7"),
  ...scene("papel", [papel1, papel2, papel3, papel4, papel5, papel6], 130, ["#F1D9C3", "#BF1920", "#0D3D30", "#ED7389", "#123BA7", "#FCC625"]),
  ...scene("crayon", [crayon1, crayon2, crayon3, crayon4, crayon5, crayon6], 225, "#FDE4C3"),
];

// The landscape plate fits wide screens, the portrait plate fits tall ones.
export const LOADER_BACKDROPS: readonly (LoaderBackdropImages & { scene: LoaderScene })[] = [
  { scene: "ola", land: olaLand, port: olaPort },
  { scene: "tinta", land: tintaLand, port: tintaPort },
  { scene: "collage", land: collageLand, port: collagePort },
  { scene: "hdl", land: hdlLand, port: hdlPort },
  { scene: "papel", land: papelLand, port: papelPort },
  { scene: "crayon", land: crayonLand, port: crayonPort },
];

// Six moving sprites per scene, one per slot around the bowl (loader-decor.tsx). Papel keeps its still plate: its colour already changes on every frame.
export const LOADER_DECOR: Partial<Record<LoaderScene, readonly LoaderDecorItem[]>> = {
  // shrimp, sparkle, onion ring, tomato slice, fish, mustard burst
  ola: [
    { image: olaDecor1, motion: "wiggle" },
    { image: olaDecor2, motion: "twinkle" },
    { image: olaDecor3, motion: "spin" },
    { image: olaDecor4, motion: "float" },
    { image: olaDecor5, motion: "swim" },
    { image: olaDecor6, motion: "spin" },
  ],
  // ink splat, brush swoosh, fish, drops, sparkle, chili
  tinta: [
    { image: tintaDecor1, motion: "twinkle" },
    { image: tintaDecor2, motion: "float" },
    { image: tintaDecor3, motion: "swim" },
    { image: tintaDecor4, motion: "float" },
    { image: tintaDecor5, motion: "twinkle" },
    { image: tintaDecor6, motion: "wiggle" },
  ],
  // fish, star, lime slice, shrimp, halftone scrap, wave
  collage: [
    { image: collageDecor1, motion: "swim" },
    { image: collageDecor2, motion: "twinkle" },
    { image: collageDecor3, motion: "spin" },
    { image: collageDecor4, motion: "wiggle" },
    { image: collageDecor5, motion: "float" },
    { image: collageDecor6, motion: "float" },
  ],
  // fish, cilantro, lime slice, red burst, shrimp, sparkle
  hdl: [
    { image: hdlDecor1, motion: "swim" },
    { image: hdlDecor2, motion: "wiggle" },
    { image: hdlDecor3, motion: "spin" },
    { image: hdlDecor4, motion: "twinkle" },
    { image: hdlDecor5, motion: "wiggle" },
    { image: hdlDecor6, motion: "twinkle" },
  ],
  // sun, fish, shrimp, star, drops, onion ring
  crayon: [
    { image: crayonDecor1, motion: "spin" },
    { image: crayonDecor2, motion: "swim" },
    { image: crayonDecor3, motion: "wiggle" },
    { image: crayonDecor4, motion: "twinkle" },
    { image: crayonDecor5, motion: "float" },
    { image: crayonDecor6, motion: "spin" },
  ],
};
