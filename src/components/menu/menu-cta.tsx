import Link from "next/link";
import index from "@/assets/menu/poster-index.webp";
import { MenuPrint } from "./menu-print";

export function MenuCta() {
  return (
    <Link href="/menu" aria-label="Ver menú" className="menu-poster-cta">
      <MenuPrint sheet={index} x={151} y={357} width={142} height={78} />
    </Link>
  );
}
