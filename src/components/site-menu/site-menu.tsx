"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import chili from "@/assets/hero/chili.webp";
import lime from "@/assets/hero/lime.webp";
import posterPaper from "@/assets/menu/poster-paper.webp";
import cocktail from "@/assets/menu/cocktail.webp";
import fish from "@/assets/menu/fish.webp";
import { ReceiptRow } from "./receipt-row";

gsap.registerPlugin(useGSAP);

const LINKS = [
  { href: "#la-casa", label: "La casa", sticker: chili },
  { href: "#menu", label: "El menú", sticker: fish },
  { href: "#local", label: "El local", sticker: cocktail },
  { href: "#eventos", label: "Los hermanos", sticker: lime },
] as const;

// Marigold receipt: the menu's cream poster paper multiplied over the colour keeps its grain.
const RECEIPT_PAPER: CSSProperties = {
  backgroundColor: "var(--color-marigold)",
  backgroundImage: `url(${posterPaper.src})`,
  backgroundBlendMode: "multiply",
};

// Match the receipt-top variant. Short landscape screens need a side tab too.
const DESKTOP = "(min-width: 48rem) and (min-height: 32rem)";
const PHONE = `not all and ${DESKTOP}`;
const REDUCED = "(prefers-reduced-motion: reduce)";
// The closed receipt moves this much further out, so its soft shadow clears the screen edge too.
const HIDE_GAP = 24;

type ReceiptMotion = { open: () => void; close: () => void; tug: (pulled: boolean) => void };

export function SiteMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const motionRef = useRef<ReceiptMotion | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // GSAP runs this only while at least one condition matches, so the phone query must be listed too.
      mm.add({ desktop: DESKTOP, phone: PHONE, reduced: REDUCED }, (context, contextSafe) => {
        const { desktop, reduced } = context.conditions as { desktop: boolean; reduced: boolean };
        const shell = shellRef.current;
        if (!shell || !contextSafe) return;
        const hidden = desktop
          ? { xPercent: 0, yPercent: -100, x: 0, y: -HIDE_GAP }
          : { xPercent: 100, yPercent: 0, x: HIDE_GAP, y: 0 };
        const shown = { xPercent: 0, yPercent: 0, x: 0, y: 0 };
        const tugAxis = desktop ? "y" : "x";
        const tugDistance = desktop ? 10 : -10;
        const hiddenOffset = desktop ? hidden.y : hidden.x;
        let current: gsap.core.Timeline | null = null;

        gsap.set(shell, hidden);
        setOpen(false);

        motionRef.current = {
          open: contextSafe(() => {
            current?.kill();
            if (reduced) {
              gsap.set(shell, shown);
              return;
            }
            current = gsap
              .timeline()
              .to(shell, { ...shown, duration: 0.6, ease: "back.out(1.5)" });
          }) as ReceiptMotion["open"],
          close: contextSafe(() => {
            current?.kill();
            if (reduced) {
              gsap.set(shell, hidden);
              return;
            }
            current = gsap
              .timeline()
              .to(shell, { [tugAxis]: tugDistance, duration: 0.12, ease: "power2.out" })
              .to(shell, { ...hidden, duration: 0.42, ease: "power3.in" });
          }) as ReceiptMotion["close"],
          tug: contextSafe((pulled: boolean) => {
            if (reduced) return;
            gsap.to(shell, {
              [tugAxis]: hiddenOffset + (pulled ? tugDistance * 0.8 : 0),
              duration: 0.25,
              ease: "power2.out",
              overwrite: "auto",
            });
          }) as ReceiptMotion["tug"],
        };

        return () => {
          current?.kill();
          motionRef.current = null;
        };
      });
    },
    { scope: rootRef }
  );

  const openMenu = useCallback(() => {
    setOpen(true);
    motionRef.current?.open();
    panelRef.current?.querySelector("a")?.focus({ preventScroll: true });
  }, []);

  const closeMenu = useCallback(() => {
    if (!open) return;
    setOpen(false);
    motionRef.current?.close();
  }, [open]);

  const toggle = useCallback(() => {
    if (open) {
      closeMenu();
    } else {
      openMenu();
    }
  }, [open, closeMenu, openMenu]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      closeMenu();
      toggleRef.current?.focus();
    };

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Node && !rootRef.current?.contains(target)) {
        closeMenu();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, closeMenu]);

  return (
    <nav
      ref={rootRef}
      aria-label="Principal"
      className="pointer-events-none fixed right-0 top-0 z-[60] receipt-top:right-[50px] [html:not([data-ready])_&]:invisible"
    >
      <div
        ref={shellRef}
        className="pointer-events-auto relative mt-3 receipt-shadow receipt-top:mt-0"
      >
        <div
          ref={panelRef}
          id="site-menu-panel"
          inert={!open}
          style={RECEIPT_PAPER}
          className="receipt-tear-bottom max-h-[calc(100dvh_-_1.5rem)] w-[min(20rem,100vw_-_4.25rem)] overflow-y-auto overscroll-contain px-5 pt-5 pb-8 text-ink receipt-top:max-h-[calc(100dvh_-_7rem)] receipt-top:w-[25rem] receipt-top:px-7 receipt-top:pt-7 receipt-top:pb-10"
        >
          <p className="text-center font-brush text-[1.6rem] leading-none tracking-[0.04em]">
            Hermanos de Leche
          </p>
          <p className="mt-1.5 text-center font-mono text-[0.68rem] uppercase tracking-[0.2em]">
            San Salvador · Ticket Nº 503
          </p>
          <ul className="mt-4">
            {LINKS.map((link, index) => (
              <li key={link.href}>
                <ReceiptRow
                  href={link.href}
                  label={link.label}
                  number={String(index + 1).padStart(2, "0")}
                  sticker={link.sticker}
                  onNavigate={closeMenu}
                />
              </li>
            ))}
          </ul>
          <div aria-hidden="true" className="origin-left border-t-[3px] border-dotted border-ink" />
          <p
            className="mt-4 flex justify-between font-mono text-[0.75rem] uppercase tracking-[0.16em]"
          >
            <span>Total</span>
            <span>¡Buen provecho!</span>
          </p>
          <div aria-hidden="true" className="receipt-barcode mt-3 h-9" />
          <p className="mt-2 text-center font-mono text-[0.62rem] uppercase tracking-[0.24em]">
            Gracias por su visita
          </p>
        </div>
        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="site-menu-panel"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={toggle}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse" && !open) motionRef.current?.tug(true);
          }}
          onPointerLeave={(event) => {
            if (event.pointerType === "mouse" && !open) motionRef.current?.tug(false);
          }}
          style={RECEIPT_PAPER}
          className="receipt-tear-left absolute right-full top-[min(17.5rem,50svh_-_4.5rem)] -z-10 flex h-[7.5rem] w-[4.25rem] flex-row-reverse items-center justify-center gap-1.5 text-ink focus-visible:outline-3 focus-visible:-outline-offset-[6px] focus-visible:outline-ink receipt-top:receipt-tear-bottom receipt-top:right-0 receipt-top:top-[calc(100%-0.55rem)] receipt-top:h-[6.65rem] receipt-top:w-[7.5rem] receipt-top:flex-col receipt-top:justify-start receipt-top:gap-2 receipt-top:pt-[2.7rem]"
        >
          <span
            aria-hidden="true"
            className="block h-[78%] border-r-[3px] border-dotted border-ink receipt-top:h-0 receipt-top:w-[78%] receipt-top:border-r-0 receipt-top:border-t-[3px]"
          />
          <span
            aria-hidden="true"
            className="font-display text-[1.05rem] uppercase leading-none tracking-[0.06em] [writing-mode:vertical-rl] receipt-top:text-[1.15rem] receipt-top:[writing-mode:horizontal-tb]"
          >
            Jálame
          </span>
        </button>
      </div>
    </nav>
  );
}
