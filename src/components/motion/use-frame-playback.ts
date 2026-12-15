import { useEffect, useState, type RefObject } from "react";

// Warm the stack just before entry, but only run it when the artwork is visible.
// IntersectionObserver alone can't detect a sticky sheet hidden by WaveWipe.
export function useFramePlayback(ref: RefObject<Element | null>) {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const root = document.documentElement;
    const sheet = document.querySelector<HTMLElement>("[data-wipe-sheet]");
    const reveal = element.closest("[data-wipe-reveal]");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let near = false;
    let intersecting = false;

    const update = () => {
      // Keep the stills on both posters until the mobile wipe has cleared.
      const enabled = !document.hidden && !motion.matches && !sheet?.hasAttribute("data-wiping");
      const covered = sheet?.hasAttribute("data-covered") ?? false;
      const currentPanel = !sheet || (reveal ? covered : !covered);
      if (enabled && near && currentPanel) setMounted(true);
      const revealed = !reveal || reveal.hasAttribute("data-inview");
      setVisible(enabled && currentPanel && intersecting && revealed && root.hasAttribute("data-ready"));
    };
    const warm = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      update();
    }, { rootMargin: "200px" });
    const view = new IntersectionObserver(([entry]) => {
      intersecting = entry.isIntersecting;
      update();
    });
    warm.observe(element);
    view.observe(element);
    const changes = new MutationObserver(update);
    changes.observe(root, { attributeFilter: ["data-ready"] });
    if (sheet) changes.observe(sheet, { attributeFilter: ["data-covered", "data-wiping"] });
    if (reveal) changes.observe(reveal, { attributeFilter: ["data-inview"] });
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      warm.disconnect();
      view.disconnect();
      changes.disconnect();
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, [ref]);

  // Keep the still visible on slow connections or if a frame fails.
  useEffect(() => {
    const element = ref.current;
    if (!mounted || !element || ready) return;
    const images = Array.from(element.querySelectorAll("img"));
    const check = () => {
      if (images.every((image) => image.complete && image.naturalWidth > 0)) setReady(true);
    };
    element.addEventListener("load", check, true);
    check();
    return () => element.removeEventListener("load", check, true);
  }, [mounted, ready, ref]);

  return { mounted, playing: visible && ready };
}
