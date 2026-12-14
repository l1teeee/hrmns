import type { StaticImageData } from "next/image";
import afterTable from "@/assets/local/after-table.webp";
import brothers from "@/assets/local/brothers.webp";
import ceviche from "@/assets/local/ceviche.webp";
import diningRoom from "@/assets/local/dining-room.webp";
import framedPosters from "@/assets/local/framed-posters.webp";
import neonCorner from "@/assets/local/neon-corner.webp";
import openDoor from "@/assets/local/open-door.webp";
import pinkWall from "@/assets/local/pink-wall.webp";
import redPanther from "@/assets/local/red-panther.webp";
import sidewalkSign from "@/assets/local/sidewalk-sign.webp";
import threeBowls from "@/assets/local/three-bowls.webp";
import tigerGarland from "@/assets/local/tiger-garland.webp";
import tigerJacket from "@/assets/local/tiger-jacket.webp";
import tigerShirt from "@/assets/local/tiger-shirt.webp";
import tiraditoCloseup from "@/assets/local/tiradito-closeup.webp";
import tostadas from "@/assets/local/tostadas.webp";

export type MediaSlot =
  | "topLeft"
  | "topCenter"
  | "topRight"
  | "middleLeft"
  | "bottomLeft"
  | "bottomCenter"
  | "upperCenter"
  | "lowerCenterLeft"
  | "lowerCenterRight"
  | "middleRight";

export type EventMedia =
  | { kind: "image"; src: StaticImageData | string; alt: string; position?: string }
  | { kind: "video"; src: string; poster: string; alt: string; position?: string };

// What each photo slot of the collage shows. Local photos stand in until there are event photos: put files in
// public/eventos and use src: "/eventos/<file>" (videos also need a poster image). position is the CSS object-position.
export const EVENT_MEDIA: Record<MediaSlot, EventMedia> = {
  topLeft: { kind: "image", src: brothers, alt: "Los hermanos sonriendo con la carta de ceviches" },
  topCenter: { kind: "image", src: diningRoom, alt: "Mesas llenas en el local" },
  topRight: { kind: "image", src: tigerShirt, alt: "Cocinero con camiseta rosa de tigres", position: "50% 30%" },
  middleLeft: { kind: "image", src: ceviche, alt: "Ceviche en un bowl rojo" },
  bottomLeft: { kind: "image", src: afterTable, alt: "Mesa después de una noche en el local", position: "50% 45%" },
  bottomCenter: { kind: "image", src: pinkWall, alt: "Pared rosa del local con sillas rojas" },
  upperCenter: { kind: "image", src: redPanther, alt: "Pantera roja junto al menú de leche de tigre" },
  lowerCenterLeft: { kind: "image", src: tostadas, alt: "Tostadas de ceviche" },
  lowerCenterRight: { kind: "image", src: tigerJacket, alt: "Chaqueta con el tigre del local" },
  middleRight: { kind: "image", src: threeBowls, alt: "Tres bowls de ceviche servidos" },
};

// Extra photos or videos that only appear in the "Ver eventos" gallery, after the collage ones.
export const MORE_EVENT_MEDIA: EventMedia[] = [
  { kind: "image", src: tiraditoCloseup, alt: "Tiradito de cerca" },
  { kind: "image", src: openDoor, alt: "El local con la puerta abierta y gente en las mesas" },
  { kind: "image", src: neonCorner, alt: "Esquina del local con sillas rojas" },
  { kind: "image", src: tigerGarland, alt: "Guirnalda de tigres" },
  { kind: "image", src: sidewalkSign, alt: "Letrero en la acera: ceviches atrevidos" },
  { kind: "image", src: framedPosters, alt: "Afiches enmarcados en la pared del local" },
];

export const GALLERY_MEDIA: EventMedia[] = [...Object.values(EVENT_MEDIA), ...MORE_EVENT_MEDIA];
