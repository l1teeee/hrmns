"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  className?: string;
  rootMargin?: string;
  once?: boolean;
  children: ReactNode;
};

const DEFAULT_ROOT_MARGIN = "0px 0px -15% 0px";

// CSS animations use data-inview to start. Looping artwork can also track when it leaves the viewport.
export function Reveal({ className, rootMargin = DEFAULT_ROOT_MARGIN, once = true, children }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const block = ref.current;
    if (!block) {
      throw new Error("Reveal needs its block element to be mounted.");
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (once && !entry.isIntersecting) return;
        setInView(entry.isIntersecting);
        if (once) observer.disconnect();
      },
      { rootMargin },
    );
    observer.observe(block);
    return () => observer.disconnect();
  }, [once, rootMargin]);

  return (
    <div ref={ref} data-inview={inView ? "" : undefined} className={className}>
      {children}
    </div>
  );
}
