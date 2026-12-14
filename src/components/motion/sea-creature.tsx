import clsx from "clsx";
import Image, { type StaticImageData } from "next/image";
import anemone from "@/assets/wave/anemone.webp";
import angelfish from "@/assets/wave/angelfish.webp";
import crab from "@/assets/wave/crab.webp";
import eel from "@/assets/wave/eel.webp";
import fishGold from "@/assets/wave/fish-gold.webp";
import fishPink from "@/assets/wave/fish-pink.webp";
import jellyfishOrange from "@/assets/wave/jellyfish-orange.webp";
import fish from "@/assets/wave/motion/fish.webp";
import jellyfish from "@/assets/wave/motion/jellyfish.webp";
import manta from "@/assets/wave/motion/manta.webp";
import octopus from "@/assets/wave/motion/octopus.webp";
import turtle from "@/assets/wave/motion/turtle.webp";
import whale from "@/assets/wave/motion/whale.webp";
import pufferfish from "@/assets/wave/pufferfish.webp";
import seahorse from "@/assets/wave/seahorse.webp";
import shell from "@/assets/wave/shell.webp";
import "./sea-creature.css";

type SeaArt = {
  image: StaticImageData;
  animated: boolean;
};

const SEA_ART = {
  anemone: { image: anemone, animated: false },
  angelfish: { image: angelfish, animated: false },
  crab: { image: crab, animated: false },
  eel: { image: eel, animated: false },
  fish: { image: fish, animated: true },
  "fish-gold": { image: fishGold, animated: false },
  "fish-pink": { image: fishPink, animated: false },
  jellyfish: { image: jellyfish, animated: true },
  "jellyfish-orange": { image: jellyfishOrange, animated: false },
  manta: { image: manta, animated: true },
  octopus: { image: octopus, animated: true },
  pufferfish: { image: pufferfish, animated: false },
  seahorse: { image: seahorse, animated: false },
  shell: { image: shell, animated: false },
  turtle: { image: turtle, animated: true },
  whale: { image: whale, animated: true },
} satisfies Record<string, SeaArt>;

type SeaCreatureProps = {
  species: keyof typeof SEA_ART;
  duration?: string;
  delay?: string;
  className?: string;
};

export function SeaCreature({ species, duration = "1.2s", delay = "0s", className }: SeaCreatureProps) {
  const { image, animated } = SEA_ART[species];

  if (!animated) {
    return (
      <div data-sea-creature={species} className={clsx("sea-creature", className)}>
        <Image src={image} alt="" unoptimized className="block h-auto w-full" />
      </div>
    );
  }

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
