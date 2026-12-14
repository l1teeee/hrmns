import Image from "next/image";
import chefBoil1 from "@/assets/menu/poster-chefs-boil-1.webp";
import chefBoil2 from "@/assets/menu/poster-chefs-boil-2.webp";
import chefBoil3 from "@/assets/menu/poster-chefs-boil-3.webp";
import heading from "@/assets/menu/poster-heading.webp";
import { Reveal } from "@/components/motion/reveal";
import { MenuPrint } from "./menu-print";

export function MenuArt() {
  return (
    <>
      <Reveal className="menu-poster-heading" rootMargin="0px -20% 0px 0px">
        <h2 id="menu-title" className="menu-poster-title">
          <span className="sr-only">Nuestro menú</span>
          <MenuPrint sheet={heading} x={42} y={148} width={474} height={233} />
        </h2>
        <p className="menu-poster-caption">
          <span className="sr-only">Ceviches, tostadas, especiales y tragos.</span>
          <MenuPrint sheet={heading} x={60} y={400} width={269} height={53} />
        </p>
      </Reveal>
      <Reveal className="menu-poster-chef" rootMargin="0px -12% 0px 0px">
        <div className="menu-poster-chef-print">
          <Image src={chefBoil1} alt="Dos cocineros sonríen detrás de la barra, listos para servir." unoptimized />
          <Image src={chefBoil2} alt="" unoptimized />
          <Image src={chefBoil3} alt="" unoptimized />
        </div>
      </Reveal>
    </>
  );
}
