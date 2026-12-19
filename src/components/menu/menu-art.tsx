"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import chefBoil1 from "@/assets/menu/poster-chefs-boil-1.webp";
import chefBoil2 from "@/assets/menu/poster-chefs-boil-2.webp";
import chefBoil3 from "@/assets/menu/poster-chefs-boil-3.webp";
import { Reveal } from "@/components/motion/reveal";
import { MenuPrint } from "./menu-print";

const CAPTION = "Ceviches, tostadas, especiales y tragos.";
const CHEF_FRAMES = [chefBoil1, chefBoil2, chefBoil3];

export function MenuArt() {
  const captionGeometry = useRef<SVGSVGElement>(null);
  const chefGeometry = useRef<SVGSVGElement>(null);
  const maskShape = useRef<SVGGElement>(null);
  const [needsMask, setNeedsMask] = useState(false);

  useEffect(() => {
    const caption = captionGeometry.current;
    const chef = chefGeometry.current;
    const shape = maskShape.current;
    if (!caption || !chef || !shape) {
      throw new Error("Menu caption needs its text and chef mask geometry.");
    }
    let frame: number;
    const alignMask = () => {
      const captionMatrix = caption.getScreenCTM();
      const chefMatrix = chef.getScreenCTM();
      if (captionMatrix && chefMatrix) {
        // Map the animated cut-out into the tilted caption's own coordinates.
        const matrix = captionMatrix.inverse().multiply(chefMatrix).scale(
          chef.clientWidth / chefBoil1.width,
          chef.clientHeight / chefBoil1.height,
        );
        shape.setAttribute("transform", `matrix(${matrix.a} ${matrix.b} ${matrix.c} ${matrix.d} ${matrix.e} ${matrix.f})`);
      }
      frame = requestAnimationFrame(alignMask);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && entry.boundingClientRect.width > 0) {
        setNeedsMask(true);
        alignMask();
      }
    });
    observer.observe(caption);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <Reveal className="menu-poster-heading" rootMargin="0px">
        <div className="menu-poster-heading-tilt">
          <MenuPrint glyph="bottomRays" className="menu-poster-header-left-rays menu-ink" />
          <h2 id="menu-title" className="menu-poster-title">
            <span className="sr-only">Nuestro menú</span>
            <span aria-hidden="true" className="menu-poster-nuestro-row">
              <MenuPrint glyph="nuestro" className="menu-poster-nuestro menu-ink" />
              <MenuPrint glyph="topRays" className="menu-poster-top-rays menu-ink" />
            </span>
            <MenuPrint glyph="menu" className="menu-poster-menu-word menu-ink" />
            <MenuPrint glyph="underline" className="menu-poster-underline menu-ink" />
          </h2>
          <MenuPrint glyph="topRays" className="menu-poster-header-right-rays menu-ink" />
          <p className="menu-poster-caption">
            <span className="menu-ink">{CAPTION}</span>
            <span aria-hidden="true" className="menu-poster-caption-white">{CAPTION}</span>
            <svg ref={captionGeometry} aria-hidden="true" className="menu-caption-geometry">
              <defs>
                <mask id="menu-caption-chefs" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%" style={{ maskType: "alpha" }}>
                  <g ref={maskShape}>
                    {needsMask && CHEF_FRAMES.map((image) => (
                      <image key={image.src} href={image.src} width={image.width} height={image.height} className="menu-caption-mask-frame" />
                    ))}
                  </g>
                </mask>
              </defs>
            </svg>
          </p>
        </div>
      </Reveal>
      <Reveal className="menu-poster-chef" rootMargin="0px -12% 0px 0px">
        <div className="menu-poster-chef-print">
          {CHEF_FRAMES.map((image, index) => (
            <Image
              key={image.src}
              src={image}
              alt={index === 0 ? "Dos cocineros sonríen detrás de la barra, listos para servir." : ""}
              sizes="(orientation: portrait) min(100vw, 50dvh), 51vw"
              fetchPriority="low"
              decoding="sync"
            />
          ))}
          <svg ref={chefGeometry} aria-hidden="true" className="menu-caption-geometry" />
          <MenuPrint glyph="bottomRays" className="menu-poster-chef-rays menu-poster-chef-rays-left menu-ink" />
          <MenuPrint glyph="topRays" className="menu-poster-chef-rays menu-poster-chef-rays-right menu-ink" />
        </div>
      </Reveal>
    </>
  );
}
