"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image, { type StaticImageData } from "next/image";
import afterTable from "@/assets/local/after-table.webp";
import barSetup from "@/assets/local/bar-setup.webp";
import brothers from "@/assets/local/brothers.webp";
import ceramicBowls from "@/assets/local/ceramic-bowls.webp";
import ceviche from "@/assets/local/ceviche.webp";
import cevichePrep from "@/assets/local/ceviche-prep.webp";
import diningRoom from "@/assets/local/dining-room.webp";
import framedPosters from "@/assets/local/framed-posters.webp";
import menuLamp from "@/assets/local/menu-lamp.webp";
import neonCorner from "@/assets/local/neon-corner.webp";
import openDoor from "@/assets/local/open-door.webp";
import picantesPoster from "@/assets/local/picantes-poster.webp";
import pinkWall from "@/assets/local/pink-wall.webp";
import posterWall from "@/assets/local/poster-wall.webp";
import redChair from "@/assets/local/red-chair.webp";
import redPanther from "@/assets/local/red-panther.webp";
import sidewalkSign from "@/assets/local/sidewalk-sign.webp";
import storefront from "@/assets/local/storefront.webp";
import threeBowls from "@/assets/local/three-bowls.webp";
import tigerGarland from "@/assets/local/tiger-garland.webp";
import tigerJacket from "@/assets/local/tiger-jacket.webp";
import tigerShirt from "@/assets/local/tiger-shirt.webp";
import tiradito from "@/assets/local/tiradito.webp";
import tiraditoCloseup from "@/assets/local/tiradito-closeup.webp";
import tostadas from "@/assets/local/tostadas.webp";
import { LocationInfo } from "./location-info";
import "./local.css";

type Card = {
  landscape: [number, number];
  portrait: [number, number];
  scale: number;
  angle: number;
  photo: StaticImageData;
};

// The coordinates mark the centre of each print. Later prints overlap the earlier ones.
const CARDS: Card[] = [
  { landscape: [4, 9], portrait: [5, 6], scale: 1.05, angle: -8, photo: tiraditoCloseup },
  { landscape: [95, 8], portrait: [94, 5], scale: 1.03, angle: 9, photo: ceramicBowls },
  { landscape: [6, 91], portrait: [7, 94], scale: .99, angle: -11, photo: tostadas },
  { landscape: [95, 92], portrait: [94, 95], scale: 1.05, angle: 7, photo: menuLamp },
  { landscape: [40, 11], portrait: [4, 42], scale: 1.01, angle: -6, photo: neonCorner },
  { landscape: [59, 7], portrait: [9, 24], scale: .98, angle: 11, photo: openDoor },
  { landscape: [4, 64], portrait: [64, 78], scale: 1.01, angle: 6, photo: afterTable },
  { landscape: [96, 35], portrait: [92, 41], scale: .99, angle: 6, photo: framedPosters },
  { landscape: [62, 93], portrait: [36, 96], scale: 1.02, angle: -8, photo: threeBowls },
  { landscape: [22, 6], portrait: [34, 4], scale: .98, angle: 9, photo: posterWall },
  { landscape: [43, 89], portrait: [64, 8], scale: .97, angle: 8, photo: picantesPoster },
  { landscape: [78, 11], portrait: [34, 75], scale: .99, angle: -9, photo: sidewalkSign },
  { landscape: [8, 36], portrait: [8, 59], scale: .98, angle: -7, photo: ceviche },
  { landscape: [94, 63], portrait: [95, 58], scale: 1.02, angle: 7, photo: tigerGarland },
  { landscape: [58, 60], portrait: [67, 60], scale: .98, angle: -9, photo: barSetup },
  { landscape: [26, 34], portrait: [38, 22], scale: .99, angle: 8, photo: redPanther },
  { landscape: [77, 65], portrait: [95, 23], scale: 1.01, angle: -9, photo: tiradito },
  { landscape: [25, 94], portrait: [33, 40], scale: .98, angle: -7, photo: pinkWall },
  { landscape: [82, 38], portrait: [67, 25], scale: 1.01, angle: -8, photo: tigerShirt },
  { landscape: [41, 65], portrait: [5, 77], scale: 1, angle: 6, photo: cevichePrep },
  { landscape: [63, 34], portrait: [63, 43], scale: .99, angle: 10, photo: redChair },
  { landscape: [22, 61], portrait: [93, 76], scale: 1.01, angle: -8, photo: tigerJacket },
  { landscape: [80, 89], portrait: [65, 92], scale: 1.03, angle: 8, photo: brothers },
  { landscape: [45, 38], portrait: [38, 56], scale: 1, angle: -6, photo: diningRoom },
];

const CUT_STEP_MS = 60;
const COLLAGE_DURATION_MS = (CARDS.length - 1) * CUT_STEP_MS + 450;

export function Local() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let visible = false;
    const syncPlayback = () => setInView(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(stage);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, []);

  return (
    <section id="local" aria-labelledby="local-title" className="local-section">
      <div
        ref={stageRef}
        data-inview={inView ? "" : undefined}
        className="local-stage"
        style={{ "--collage-duration": `${COLLAGE_DURATION_MS}ms` } as CSSProperties}
      >
        <div aria-hidden="true" className="local-collage">
          {CARDS.map(({ landscape, portrait, scale, angle, photo }, index) => (
            <div
              key={index}
              className="local-card"
              style={{
                "--x": `${landscape[0]}%`,
                "--y": `${landscape[1]}%`,
                "--portrait-x": `${portrait[0]}%`,
                "--portrait-y": `${portrait[1]}%`,
                "--scale": scale,
                "--angle": `${angle}deg`,
                "--delay": `${index * CUT_STEP_MS}ms`,
              } as CSSProperties}
            >
              <Image
                src={photo}
                alt=""
                fill
                sizes="(max-aspect-ratio: 1/1) 52vw, 35vw"
                className="local-photo"
              />
            </div>
          ))}
        </div>

        <div className="local-feature">
          <Image
            src={storefront}
            alt="Fachada nocturna de Hermanos de Leche"
            fill
            placeholder="blur"
            sizes="(max-aspect-ratio: 1/1) 90vw, 54vh"
            className="local-photo"
          />
        </div>

        <h2 className="local-title" id="local-title">
          <span className="sr-only">El local de los hermanos</span>
        </h2>

        <LocationInfo />
      </div>
    </section>
  );
}
