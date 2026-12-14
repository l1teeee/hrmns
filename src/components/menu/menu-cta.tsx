import Link from "next/link";
import { MenuPrint } from "./menu-print";

export function MenuCta() {
  return (
    <Link href="/menu" aria-label="Ver menú" className="menu-poster-cta">
      <MenuPrint glyph="arrow" className="menu-ink" />
    </Link>
  );
}
