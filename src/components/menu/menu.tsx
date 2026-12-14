import { Reveal } from "@/components/motion/reveal";
import { MenuArt } from "./menu-art";
import { MenuCta } from "./menu-cta";
import { MenuList } from "./menu-list";
import "./menu.css";

export function Menu() {
  return (
    <div className="menu-poster-sheet">
      <div aria-hidden="true" className="menu-poster-tear">
        <div className="menu-poster-tear-paper" />
      </div>
      <section id="menu" aria-labelledby="menu-title" className="menu-poster">
        <div className="menu-poster-board">
          <MenuArt />
          <Reveal className="menu-poster-index" rootMargin="0px -5% 0px 0px">
            <MenuList />
            <MenuCta />
          </Reveal>
        </div>
        {/* Starts 1px in: blended over the poster anti-aliased left edge during the pan, the grain draws a dark hairline. */}
        <div aria-hidden="true" className="paper-grain pointer-events-none absolute inset-y-0 right-0 left-px z-10 opacity-40 mix-blend-overlay motion-safe:animate-story-grain" />
      </section>
    </div>
  );
}
