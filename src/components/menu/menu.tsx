import { Reveal } from "@/components/motion/reveal";
import { MenuArt } from "./menu-art";
import { MenuHalftone } from "./menu-halftone";
import { MenuList } from "./menu-list";
import { MenuPrint } from "./menu-print";
import "./menu.css";

export function Menu() {
  return (
    <div className="menu-poster-sheet">
      <svg aria-hidden="true" focusable="false" className="menu-poster-defs">
        <defs>
          <filter id="menu-letterpress" x="-4%" y="-10%" width="108%" height="120%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.15" numOctaves={2} seed={5} result="edgeNoise" />
            <feDisplacementMap in="SourceGraphic" in2="edgeNoise" scale={1.45} xChannelSelector="R" yChannelSelector="G" result="bled" />
            <feTurbulence type="fractalNoise" baseFrequency="0.022 0.036" numOctaves={3} seed={14} result="blotch" />
            <feTurbulence type="fractalNoise" baseFrequency="0.76" numOctaves={3} seed={29} result="pores" />
            <feComposite operator="arithmetic" in="pores" in2="blotch" k1={0} k2={0.62} k3={0.58} k4={-0.12} result="inkMap" />
            <feComponentTransfer in="inkMap" result="texturedInk">
              <feFuncR type="table" tableValues="0.88 0.84 0.78 0.63" />
              <feFuncG type="table" tableValues="0.15 0.09 0.055 0.025" />
              <feFuncB type="table" tableValues="0.12 0.07 0.045 0.02" />
              <feFuncA type="table" tableValues="0.16 0.72 0.96 1 1" />
            </feComponentTransfer>
            <feComposite in="texturedInk" in2="bled" operator="in" />
          </filter>
        </defs>
      </svg>
      <div aria-hidden="true" className="menu-poster-tear">
        <div className="menu-poster-tear-paper" />
      </div>
      <section id="menu" aria-labelledby="menu-title" className="menu-poster">
        <MenuHalftone variant="corner" />
        <MenuHalftone variant="corner" className="menu-poster-halftone-corner-br" />
        <div aria-hidden="true" className="menu-poster-wear" />
        <div className="menu-poster-board">
          <MenuHalftone variant="shoulder" />
          <MenuArt />
          <Reveal className="menu-poster-index" rootMargin="0px">
            <MenuList />
            <div className="menu-poster-footer">
              <MenuPrint glyph="bottomRays" className="menu-poster-bottom-rays menu-ink" />
              <div aria-hidden="true" className="menu-poster-arrow">
                <MenuPrint glyph="arrow" className="menu-ink" />
              </div>
            </div>
          </Reveal>
        </div>
        {/* Starts 1px in: blended over the poster anti-aliased left edge during the pan, the grain draws a dark hairline.
            Phones skip it: the blended full-screen grain makes Android Chrome drop tiles during the pan. */}
        <div aria-hidden="true" className="paper-grain pointer-events-none absolute inset-y-0 right-0 left-px z-10 opacity-45 mix-blend-overlay motion-safe:animate-story-grain pointer-coarse:hidden" />
      </section>
    </div>
  );
}
