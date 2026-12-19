"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import faceA from "@/assets/faces/face-a.png";
import faceB from "@/assets/faces/face-b.png";
import paper from "@/assets/faces/paper.png";
import { EventsCollage } from "@/components/events/events";
import "./faces.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Phase = "faces" | "events";

const CELL_COUNT = 16;
const CUT_STEP_MS = 20;
const ENTER_DURATION_MS = (CELL_COUNT - 1) * CUT_STEP_MS + 250;
const EXIT_DURATION_MS = Math.ceil(((CELL_COUNT - 1) * CUT_STEP_MS) / 2) + 80;
const SHUFFLE_STEP_MS = 180;
// Cell index = row * 4 + column. Each entry lists the faces hidden during that beat.
const HIDDEN_PATTERNS: number[][] = [[], [5, 6, 9], [2, 11, 12], [8, 13, 14], [], [0, 7, 10], [3, 4, 15], [1, 9, 14]];

export function Faces() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [phase, setPhase] = useState<Phase>("faces");
  const [step, setStep] = useState(0);
  const [facesDone, setFacesDone] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) {
      throw new Error("Faces needs its stage element to be mounted.");
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < .5) return;
        setInView(true);
        // Reduced-motion visitors skip the faces and go straight to the events.
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPhase("events");
        observer.disconnect();
      },
      { threshold: .5 },
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || phase === "events") return;

    const wait = step === 0 ? ENTER_DURATION_MS : SHUFFLE_STEP_MS;
    const timer = window.setTimeout(() => {
      if (step === HIDDEN_PATTERNS.length - 1) {
        setPhase("events");
        return;
      }
      setStep(step + 1);
    }, wait);

    return () => window.clearTimeout(timer);
  }, [inView, phase, step]);

  useEffect(() => {
    if (phase !== "events") return;
    const timer = window.setTimeout(() => setFacesDone(true), EXIT_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [phase]);

  // Feeds --scroll (0 to 1) to the events pieces so they drift at different depths while the section passes.
  useGSAP(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) {
      throw new Error("Faces needs its section and stage to be mounted.");
    }
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(stage, { "--scroll": 0 }, {
        "--scroll": 1,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
      });
    });
    return () => media.revert();
  }, { scope: sectionRef });

  const hidden = HIDDEN_PATTERNS[step];

  return (
    <section ref={sectionRef} id="eventos" aria-labelledby="faces-title" data-phase={phase} className="faces-section">
      <div ref={stageRef} className="faces-stage">
        <h2 className="sr-only" id="faces-title">Los hermanos</h2>
        <Image src={paper} alt="" fill sizes="100vw" className="faces-paper" />
        {!facesDone ? (
          <>
            <svg aria-hidden="true" focusable="false" className="faces-key-defs">
              {/* The cyan background of the face PNGs is keyed out; the face keeps its gray, the edge alpha is blurred so the cut-out edge is soft; the filter region is the image box so nothing outside it turns opaque; cyan areas are tinted paper-gray so the soft edge has no dark halo. */}
              <filter id="faces-key" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
                <feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  1 -1 0 1 0" result="keyed" />
                <feColorMatrix in="keyed" type="matrix" values=".1 .9 0 0 0  .1 .9 0 0 0  .1 .9 0 0 0  0 0 0 0 1" result="solid" />
                <feColorMatrix in="keyed" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="shape" />
                <feGaussianBlur in="shape" stdDeviation="1.2" result="softShape" />
                <feComponentTransfer in="softShape" result="softAlpha">
                  <feFuncA type="linear" slope="1.3" intercept="-.15" />
                </feComponentTransfer>
                <feComposite in="solid" in2="softAlpha" operator="in" />
              </filter>
            </svg>
            <div data-inview={inView ? "" : undefined} aria-hidden="true" className="faces-grid">
              {Array.from({ length: CELL_COUNT }, (_, index) => (
                <div
                  key={index}
                  className="faces-cell"
                  data-hidden={hidden.includes(index) ? "" : undefined}
                  style={{ "--delay": `${index * CUT_STEP_MS}ms` } as CSSProperties}
                >
                  {/* unoptimized keeps the cyan exact (lossy re-encoding would break the key). */}
                  <Image
                    src={index % 2 === 0 ? faceA : faceB}
                    alt=""
                    unoptimized
                    sizes="(max-aspect-ratio: 1/1) 44vw, 40vh"
                    className="faces-face"
                  />
                </div>
              ))}
            </div>
          </>
        ) : null}
        <EventsCollage active={phase === "events"} preload={inView} />
      </div>
    </section>
  );
}
