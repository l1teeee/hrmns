import clsx from "clsx";
import Image, { type StaticImageData } from "next/image";
import anemone from "@/assets/wave/motion/anemone.webp";
import angelfish from "@/assets/wave/motion/angelfish.webp";
import crab from "@/assets/wave/motion/crab.webp";
import eel from "@/assets/wave/motion/eel.webp";
import fishGold from "@/assets/wave/motion/fish-gold.webp";
import fishPink from "@/assets/wave/motion/fish-pink.webp";
import fish from "@/assets/wave/motion/fish.webp";
import jellyfishOrange from "@/assets/wave/motion/jellyfish-orange.webp";
import jellyfish from "@/assets/wave/motion/jellyfish.webp";
import manta from "@/assets/wave/motion/manta.webp";
import octopus from "@/assets/wave/motion/octopus.webp";
import pufferfish from "@/assets/wave/motion/pufferfish.webp";
import seahorse from "@/assets/wave/motion/seahorse.webp";
import shell from "@/assets/wave/motion/shell.webp";
import turtle from "@/assets/wave/motion/turtle.webp";
import whale from "@/assets/wave/motion/whale.webp";
import "./sea-creature.css";

const SEA_ATLASES = {
  anemone,
  angelfish,
  crab,
  eel,
  fish,
  "fish-gold": fishGold,
  "fish-pink": fishPink,
  jellyfish,
  "jellyfish-orange": jellyfishOrange,
  manta,
  octopus,
  pufferfish,
  seahorse,
  shell,
  turtle,
  whale,
} satisfies Record<string, StaticImageData>;

// Each image is an eight-frame strip. Size for all eight cells together so
// small fish don't decode full 2600px atlases on high-density phones.
const STRIP_SIZES: Partial<Record<keyof typeof SEA_ATLASES, string>> = {
  anemone: "(min-width: 64rem) 48vw, 104vw",
  angelfish: "(min-width: 64rem) 40vw, 104vw",
  crab: "(min-width: 64rem) 40vw, 112vw",
  eel: "(min-width: 64rem) 36vw, 96vw",
  fish: "(min-width: 64rem) 56vw, 144vw",
  "fish-gold": "(min-width: 64rem) 40vw, 104vw",
  "fish-pink": "(min-width: 64rem) 28vw, 72vw",
  jellyfish: "(min-width: 64rem) 48vw, 128vw",
  "jellyfish-orange": "(min-width: 64rem) 36vw, 96vw",
  pufferfish: "(min-width: 64rem) 48vw, 120vw",
  seahorse: "(min-width: 64rem) 30vw, 80vw",
  shell: "(min-width: 64rem) 32vw, 80vw",
};

type SeaCreatureProps = {
  species: keyof typeof SEA_ATLASES;
  duration?: string;
  delay?: string;
  className?: string;
};

export function SeaCreature({ species, duration = "1.2s", delay = "0s", className }: SeaCreatureProps) {
  const image = SEA_ATLASES[species];
  const sizes = STRIP_SIZES[species];

  return (
    <div
      data-sea-creature={species}
      className={clsx("sea-creature", className)}
      style={{ aspectRatio: `${image.width / 8} / ${image.height}` }}
    >
      <Image
        src={image}
        alt=""
        sizes={sizes}
        unoptimized={!sizes}
        className="sea-creature-atlas"
        style={{ animationDuration: duration, animationDelay: delay }}
      />
    </div>
  );
}
