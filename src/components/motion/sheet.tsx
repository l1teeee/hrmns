"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type SheetProps = {
  children: ReactNode;
};

// Sticks once its bottom reaches the viewport bottom, so the next content slides up underneath it.
// It stays above that content, hiding it, until WaveWipe hides the sheet once the water fills the screen.
export function Sheet({ children }: SheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | null>(null);

  useEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet) {
      throw new Error("Sheet needs its element to be mounted.");
    }
    const observer = new ResizeObserver(([entry]) => setHeight(entry.borderBoxSize[0].blockSize));
    observer.observe(sheet);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={sheetRef}
      data-wipe-sheet
      className="relative z-10 motion-safe:sticky"
      style={height === null ? undefined : { top: `min(0px, calc(100svh - ${height}px))` }}
    >
      {children}
    </div>
  );
}
