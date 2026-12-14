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

type SeaCreatureProps = {
  species: keyof typeof SEA_ATLASES;
  duration?: string;
  delay?: string;
  className?: string;
};

export function SeaCreature({ species, duration = "1.2s", delay = "0s", className }: SeaCreatureProps) {
  const image = SEA_ATLASES[species];

  return (
    <div
      data-sea-creature={species}
      className={clsx("sea-creature", className)}
      style={{ aspectRatio: `${image.width / 8} / ${image.height}` }}
    >
      <Image
        src={image}
        alt=""
        unoptimized
        className="sea-creature-atlas"
        style={{ animationDuration: duration, animationDelay: delay }}
      />
    </div>
  );
}
