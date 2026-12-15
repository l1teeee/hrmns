import clsx from "clsx";
import Image from "next/image";
import baitBall from "@/assets/wave/bait-ball.webp";
import brainCoral from "@/assets/wave/brain-coral.webp";
import chest from "@/assets/wave/chest.webp";
import coral from "@/assets/wave/coral.webp";
import fanCoral from "@/assets/wave/fan-coral.webp";
import kelp from "@/assets/wave/kelp.webp";
import seaweed from "@/assets/wave/seaweed.webp";
import shipwreck from "@/assets/wave/shipwreck.webp";
import sponge from "@/assets/wave/sponge.webp";
import starfish from "@/assets/wave/starfish.webp";
import { Star } from "@/components/hero/star";
import { SeaCreature } from "./sea-creature";

const SCHOOLS = [
  {
    species: "fish",
    top: "30%",
    duration: "12s",
    delay: "-4s",
    flipped: false,
    fish: [
      { offset: "0%", lift: "0%", width: "w-[18vw] lg:w-[7vw]" },
      { offset: "-7vw", lift: "60%", width: "w-[14vw] lg:w-[5.5vw]" },
      { offset: "-12vw", lift: "-40%", width: "w-[11vw] lg:w-[4.5vw]" },
    ],
  },
  {
    species: "fish-gold",
    top: "58%",
    duration: "15s",
    delay: "-9s",
    flipped: true,
    fish: [
      { offset: "0%", lift: "0%", width: "w-[13vw] lg:w-[5vw]" },
      { offset: "-6vw", lift: "-55%", width: "w-[10vw] lg:w-[4vw]" },
      { offset: "-10vw", lift: "50%", width: "w-[9vw] lg:w-[3.5vw]" },
      { offset: "-15vw", lift: "5%", width: "w-[8vw] lg:w-[3vw]" },
    ],
  },
  {
    species: "fish-pink",
    top: "44%",
    duration: "13s",
    delay: "-6s",
    flipped: false,
    fish: [
      { offset: "0%", lift: "0%", width: "w-[9vw] lg:w-[3.5vw]" },
      { offset: "-4vw", lift: "-70%", width: "w-[8vw] lg:w-[3vw]" },
      { offset: "-5vw", lift: "80%", width: "w-[8vw] lg:w-[3vw]" },
      { offset: "-8vw", lift: "5%", width: "w-[7vw] lg:w-[2.8vw]" },
      { offset: "-10vw", lift: "-110%", width: "w-[7vw] lg:w-[2.6vw]" },
      { offset: "-11vw", lift: "120%", width: "w-[6vw] lg:w-[2.5vw]" },
      { offset: "-14vw", lift: "-30%", width: "w-[6vw] lg:w-[2.4vw]" },
      { offset: "-16vw", lift: "60%", width: "w-[6vw] lg:w-[2.3vw]" },
      { offset: "-19vw", lift: "10%", width: "w-[5vw] lg:w-[2.2vw]" },
    ],
  },
  {
    species: "fish-gold",
    top: "16%",
    duration: "17s",
    delay: "-11s",
    flipped: true,
    fish: [
      { offset: "0%", lift: "0%", width: "w-[7vw] lg:w-[2.4vw]" },
      { offset: "-3vw", lift: "-60%", width: "w-[6vw] lg:w-[2.2vw]" },
      { offset: "-4vw", lift: "70%", width: "w-[6vw] lg:w-[2.1vw]" },
      { offset: "-7vw", lift: "0%", width: "w-[5vw] lg:w-[2vw]" },
      { offset: "-9vw", lift: "-50%", width: "w-[5vw] lg:w-[1.9vw]" },
      { offset: "-10vw", lift: "60%", width: "w-[5vw] lg:w-[1.8vw]" },
    ],
  },
  {
    species: "angelfish",
    top: "66%",
    duration: "22s",
    delay: "-3s",
    flipped: false,
    fish: [
      { offset: "0%", lift: "0%", width: "w-[13vw] lg:w-[5vw]" },
      { offset: "-8vw", lift: "-35%", width: "w-[10vw] lg:w-[4vw]" },
    ],
  },
] as const;

const BUBBLES = [
  { left: "8%", bottom: "4%", size: "14px", duration: "9s", delay: "-1s" },
  { left: "19%", bottom: "22%", size: "24px", duration: "10s", delay: "-6s" },
  { left: "31%", bottom: "8%", size: "12px", duration: "8.5s", delay: "-3s" },
  { left: "44%", bottom: "28%", size: "20px", duration: "11s", delay: "-8s" },
  { left: "56%", bottom: "6%", size: "28px", duration: "9.5s", delay: "-2s" },
  { left: "68%", bottom: "18%", size: "12px", duration: "8s", delay: "-5s" },
  { left: "79%", bottom: "10%", size: "22px", duration: "10.5s", delay: "-7s" },
  { left: "91%", bottom: "26%", size: "16px", duration: "9s", delay: "-4s" },
  { left: "12%", bottom: "14%", size: "10px", duration: "7.5s", delay: "-2.5s" },
  { left: "26%", bottom: "2%", size: "18px", duration: "9s", delay: "-6.5s" },
  { left: "37%", bottom: "16%", size: "10px", duration: "8s", delay: "-4.5s" },
  { left: "61%", bottom: "30%", size: "16px", duration: "10s", delay: "-1.5s" },
  { left: "73%", bottom: "4%", size: "12px", duration: "8.5s", delay: "-8s" },
  { left: "86%", bottom: "12%", size: "26px", duration: "11s", delay: "-3.5s" },
] as const;

const STREAM = [
  { left: "0px", size: "8px", duration: "5s", delay: "0s" },
  { left: "6px", size: "12px", duration: "6s", delay: "-1.5s" },
  { left: "-4px", size: "6px", duration: "4.5s", delay: "-3s" },
  { left: "3px", size: "10px", duration: "5.5s", delay: "-4.2s" },
] as const;

const PLANKTON = [
  { left: "4%", top: "70%", size: "3px", duration: "11s", delay: "-1s" },
  { left: "9%", top: "30%", size: "4px", duration: "14s", delay: "-6s" },
  { left: "15%", top: "55%", size: "3px", duration: "12s", delay: "-9s" },
  { left: "21%", top: "20%", size: "5px", duration: "16s", delay: "-3s" },
  { left: "27%", top: "80%", size: "3px", duration: "10s", delay: "-7s" },
  { left: "33%", top: "42%", size: "4px", duration: "13s", delay: "-2s" },
  { left: "39%", top: "65%", size: "3px", duration: "15s", delay: "-11s" },
  { left: "45%", top: "25%", size: "4px", duration: "12s", delay: "-5s" },
  { left: "51%", top: "50%", size: "3px", duration: "11s", delay: "-8s" },
  { left: "57%", top: "75%", size: "5px", duration: "14s", delay: "-4s" },
  { left: "63%", top: "35%", size: "3px", duration: "13s", delay: "-10s" },
  { left: "69%", top: "60%", size: "4px", duration: "16s", delay: "-1.5s" },
  { left: "75%", top: "15%", size: "3px", duration: "12s", delay: "-6.5s" },
  { left: "81%", top: "45%", size: "4px", duration: "10s", delay: "-3.5s" },
  { left: "87%", top: "70%", size: "3px", duration: "15s", delay: "-9.5s" },
  { left: "92%", top: "28%", size: "5px", duration: "13s", delay: "-2.5s" },
  { left: "96%", top: "58%", size: "3px", duration: "11s", delay: "-7.5s" },
  { left: "48%", top: "88%", size: "4px", duration: "14s", delay: "-12s" },
] as const;

function BubbleStream({ className }: { className: string }) {
  return (
    <div className={clsx("absolute", className)}>
      {STREAM.map(({ left, size, duration, delay }) => (
        <span
          key={`${left}-${delay}`}
          className="absolute bottom-0 rounded-full border-2 border-cream/80 motion-safe:animate-wipe-bubble"
          style={{
            left,
            width: size,
            height: size,
            animationDuration: duration,
            animationDelay: delay,
          }}
        />
      ))}
    </div>
  );
}

export function WipeSea({ active }: { active: boolean }) {
  return (
    <div
      data-sea-active={active}
      className="absolute inset-x-0 bottom-0 top-[calc(var(--foam-share)*100%)] overflow-hidden"
    >
      <div className="pointer-events-none absolute -top-[5%] left-[12%] h-[90%] w-[20vw] origin-top rotate-[18deg] bg-[linear-gradient(90deg,transparent,rgb(253_233_202/0.32)_50%,transparent)] [mask-image:linear-gradient(to_bottom,#000,transparent)] lg:w-[11vw] motion-safe:animate-water-rays" />
      <div
        className="pointer-events-none absolute -top-[5%] left-[34%] h-[90%] w-[12vw] origin-top rotate-[18deg] bg-[linear-gradient(90deg,transparent,rgb(253_233_202/0.28)_50%,transparent)] [mask-image:linear-gradient(to_bottom,#000,transparent)] lg:w-[7vw] motion-safe:animate-water-rays"
        style={{ animationDelay: "-3.5s", animationDuration: "9s" }}
      />
      <div className="absolute inset-0 opacity-60 saturate-[0.75]">
        <div className="absolute bottom-[9%] left-[26%] w-[46vw] lg:w-[22vw]">
          <Image src={shipwreck} alt="" sizes="(min-width: 64rem) 22vw, 46vw" className="block h-auto w-full" />
          <BubbleStream className="bottom-[70%] left-[48%]" />
        </div>
        <div className="absolute inset-x-0 top-[20%] -scale-x-100">
          <div
            className="relative sea-travel-cruise"
            style={{ animationDuration: "48s", animationDelay: "-30s" }}
          >
            <div
              className="absolute left-0 top-0 w-[62vw] lg:w-[28vw] motion-safe:animate-water-glide"
              style={{ animationDuration: "8s" }}
            >
              <SeaCreature species="whale" duration="2s" delay="-0.35s" />
            </div>
          </div>
        </div>
        <div className="absolute inset-x-0 top-[4%]">
          <div
            className="relative sea-travel-cruise"
            style={{ animationDuration: "34s", animationDelay: "-6s" }}
          >
            <div className="absolute left-0 top-0 w-[34vw] lg:w-[13vw]">
              <SeaCreature species="manta" duration="1.7s" delay="-0.68s" />
            </div>
          </div>
        </div>
        <div className="absolute right-[8%] top-[24%] w-[32vw] lg:w-[13vw] motion-safe:animate-water-spin">
          <Image src={baitBall} alt="" sizes="(min-width: 64rem) 13vw, 32vw" className="block h-auto w-full" />
        </div>
      </div>
      <div
        className="absolute bottom-0 left-0 w-[18vw] lg:w-[7vw] origin-bottom motion-safe:animate-water-sway"
        style={{ animationDuration: "5s", animationDelay: "0s" }}
      >
        <Image src={kelp} alt="" sizes="(min-width: 64rem) 7vw, 18vw" className="block h-auto w-full" />
      </div>
      <div
        className="absolute bottom-[2%] left-[50%] w-[14vw] lg:w-[5.5vw] origin-bottom motion-safe:animate-water-sway"
        style={{ animationDuration: "6s", animationDelay: "-2s" }}
      >
        <Image src={kelp} alt="" sizes="(min-width: 64rem) 5.5vw, 14vw" className="block h-auto w-full" />
      </div>
      <div
        className="absolute bottom-0 right-0 w-[16vw] lg:w-[6.5vw] origin-bottom motion-safe:animate-water-sway"
        style={{ animationDuration: "4.5s", animationDelay: "-1s" }}
      >
        <Image src={kelp} alt="" sizes="(min-width: 64rem) 6.5vw, 16vw" className="block h-auto w-full" />
      </div>
      {SCHOOLS.map((school, schoolIndex) => (
        <div
          key={school.top}
          className={clsx("absolute inset-x-0", school.flipped && "-scale-x-100")}
          style={{ top: school.top }}
        >
          <div
            className="relative sea-travel-swim"
            style={{ animationDuration: school.duration, animationDelay: school.delay }}
          >
            {school.fish.map((member, index) => (
              <div
                key={`${member.offset}-${member.lift}`}
                className={clsx("absolute left-0 top-0", member.width, index >= 3 && "max-lg:hidden")}
                style={{ translate: `${member.offset} ${member.lift}` }}
              >
                <SeaCreature
                  species={school.species}
                  duration={`${900 + schoolIndex * 150}ms`}
                  delay={`${-(170 * schoolIndex + 110 * (index + 1))}ms`}
                />
              </div>
            ))}
          </div>
        </div>
      ))}
      <div className="absolute inset-x-0 top-[44%]">
        <div
          className="relative sea-travel-swim"
          style={{ animationDuration: "26s", animationDelay: "-17s" }}
        >
          <div className="absolute left-0 top-0 w-[30vw] lg:w-[12vw]">
            <SeaCreature species="turtle" duration="1.6s" delay="-0.5s" />
          </div>
        </div>
      </div>
      <div
        className="absolute left-[70%] top-[6%] w-[16vw] lg:w-[6vw] motion-safe:animate-water-float"
        style={{ animationDuration: "6s", animationDelay: "-1s" }}
      >
        <SeaCreature species="jellyfish" duration="1.6s" delay="-0.2s" />
      </div>
      <div
        className="absolute left-[14%] top-[16%] w-[11vw] lg:w-[4vw] motion-safe:animate-water-float"
        style={{ animationDuration: "5s", animationDelay: "-3s" }}
      >
        <SeaCreature species="jellyfish" duration="1.8s" delay="-0.87s" />
      </div>
      <div
        className="absolute left-[42%] top-[10%] w-[10vw] lg:w-[4vw] motion-safe:animate-water-float"
        style={{ animationDuration: "5.5s", animationDelay: "-2s" }}
      >
        <SeaCreature species="jellyfish-orange" duration="1.45s" delay="-0.48s" />
      </div>
      <div
        className="absolute left-[86%] top-[34%] w-[10vw] lg:w-[3.8vw] motion-safe:animate-water-float"
        style={{ animationDuration: "4s", animationDelay: "-2s" }}
      >
        <SeaCreature species="seahorse" duration="1.3s" delay="-0.72s" />
      </div>
      <div
        className="absolute left-[22%] top-[50%] w-[15vw] lg:w-[6vw] motion-safe:animate-water-float"
        style={{ animationDuration: "5s", animationDelay: "-2.5s" }}
      >
        <SeaCreature species="pufferfish" duration="1.9s" delay="-0.85s" />
      </div>
      <div
        className="absolute bottom-[8%] left-[13%] w-[26vw] lg:w-[11vw] motion-safe:animate-water-float"
        style={{ animationDuration: "5s", animationDelay: "-1s" }}
      >
        <SeaCreature species="octopus" duration="1.8s" delay="-0.6s" />
      </div>
      <div className="absolute bottom-[1%] left-[22%] w-[14vw] lg:w-[6vw] origin-bottom motion-safe:animate-water-breathe">
        <Image src={sponge} alt="" sizes="(min-width: 64rem) 6vw, 14vw" className="block h-auto w-full" />
      </div>
      <div
        className="absolute bottom-[1%] left-[35%] w-[16vw] lg:w-[6.5vw] origin-bottom motion-safe:animate-water-breathe"
        style={{ animationDuration: "5.5s", animationDelay: "-2s" }}
      >
        <Image src={brainCoral} alt="" sizes="(min-width: 64rem) 6.5vw, 16vw" className="block h-auto w-full" />
      </div>
      <div className="absolute bottom-[2%] left-[56%] w-[13vw] lg:w-[5vw]">
        <SeaCreature species="anemone" duration="1.9s" delay="-0.38s" />
      </div>
      <div className="absolute bottom-[3%] left-[2%] w-[28vw] origin-bottom lg:w-[12vw] motion-safe:animate-water-sway">
        <Image src={coral} alt="" sizes="(min-width: 64rem) 12vw, 28vw" className="block h-auto w-full" />
      </div>
      <div
        className="absolute right-[4%] bottom-[1%] w-[22vw] origin-bottom lg:w-[9vw] motion-safe:animate-water-sway"
        style={{ animationDuration: "4s", animationDelay: "-1s" }}
      >
        <Image src={seaweed} alt="" sizes="(min-width: 64rem) 9vw, 22vw" className="block h-auto w-full" />
      </div>
      <div
        className="absolute bottom-[2%] right-[17%] w-[24vw] lg:w-[10vw] origin-bottom motion-safe:animate-water-sway"
        style={{ animationDuration: "6.5s", animationDelay: "-3s" }}
      >
        <Image src={fanCoral} alt="" sizes="(min-width: 64rem) 10vw, 24vw" className="block h-auto w-full" />
      </div>
      <div
        className="absolute bottom-[3%] left-[30%] w-[12vw] lg:w-[4.5vw] -rotate-12 origin-bottom motion-safe:animate-water-sway"
        style={{ animationDuration: "8s" }}
      >
        <Image src={starfish} alt="" sizes="(min-width: 64rem) 4.5vw, 12vw" className="block h-auto w-full" />
      </div>
      <div
        className="absolute bottom-[2%] left-[63%] w-[10vw] lg:w-[4vw] rotate-6 origin-bottom motion-safe:animate-water-sway"
        style={{ animationDuration: "7s", animationDelay: "-1s" }}
      >
        <SeaCreature species="shell" duration="2s" delay="-0.72s" />
      </div>
      <div className="absolute bottom-[2%] left-[44%] w-[15vw] lg:w-[6vw] motion-safe:animate-water-scuttle">
        <SeaCreature species="crab" duration="1s" delay="-0.28s" />
      </div>
      <div className="absolute bottom-[14%] left-[60%] w-[12vw] lg:w-[4.5vw]">
        <SeaCreature species="eel" duration="1.5s" delay="-0.65s" />
      </div>
      <div className="absolute bottom-[2%] left-[68%] w-[16vw] lg:w-[7vw]">
        <Image src={chest} alt="" sizes="(min-width: 64rem) 7vw, 16vw" className="block h-auto w-full" />
        <BubbleStream className="bottom-[55%] left-[45%]" />
        <div className="absolute left-[18%] top-[18%] w-[12%]">
          <Star className="block w-full motion-safe:animate-hero-twinkle" />
        </div>
        <div className="absolute left-[70%] top-[30%] w-[9%]" style={{ animationDelay: "-1.2s" }}>
          <Star className="block w-full motion-safe:animate-hero-twinkle" />
        </div>
      </div>
      {BUBBLES.map(({ left, bottom, size, duration, delay }, index) => (
        <span
          key={`${left}-${bottom}`}
          className={clsx(
            "absolute rounded-full border-2 border-cream/80 bg-[radial-gradient(circle_at_32%_30%,var(--color-cream)_0_14%,transparent_16%)] motion-safe:animate-wipe-bubble",
            index % 2 === 1 && "max-lg:hidden",
          )}
          style={{
            left,
            bottom,
            width: size,
            height: size,
            animationDuration: duration,
            animationDelay: delay,
          }}
        />
      ))}
      {PLANKTON.map(({ left, top, size, duration, delay }, index) => (
        <span
          key={`${left}-${top}`}
          className={clsx("absolute rounded-full bg-cream/70 motion-safe:animate-water-plankton", index % 2 === 1 && "max-lg:hidden")}
          style={{
            left,
            top,
            width: size,
            height: size,
            animationDuration: duration,
            animationDelay: delay,
          }}
        />
      ))}
    </div>
  );
}
