"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  className?: string;
  rootMargin?: string;
  children: ReactNode;
};

const DEFAULT_ROOT_MARGIN = "0px 0px -15% 0px";

// Marks its block with data-inview once it scrolls into view; the CSS entry animations inside wait for it (see .menu-await in globals.css).
export function Reveal({ className, rootMargin = DEFAULT_ROOT_MARGIN, children }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const block = ref.current;
    if (!block) {
      throw new Error("Reveal needs its block element to be mounted.");
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setInView(true);
        observer.disconnect();
      },
      { rootMargin },
    );
    observer.observe(block);
    return () => observer.disconnect();
  }, [rootMargin]);

  return (
    <div ref={ref} data-inview={inView ? "" : undefined} className={className}>
      {children}
    </div>
  );
}
