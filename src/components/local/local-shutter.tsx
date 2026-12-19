import type { Ref } from "react";
import { getImageProps } from "next/image";
import shutterLand from "@/assets/local/shutter-land.webp";
import shutterPort from "@/assets/local/shutter-port.webp";

type LocalShutterProps = { ref: Ref<HTMLDivElement> };

export function LocalShutter({ ref }: LocalShutterProps) {
  const common = { alt: "", sizes: "100vw" };
  const {
    props: { srcSet: landSrcSet },
  } = getImageProps({ ...common, src: shutterLand });
  const {
    props: { srcSet: portSrcSet, ...imgProps },
  } = getImageProps({ ...common, src: shutterPort });

  return (
    <div ref={ref} aria-hidden="true" className="local-shutter">
      <picture>
        <source media="(min-aspect-ratio: 1/1)" srcSet={landSrcSet} />
        {/* Sync decoding avoids Chrome on Android leaving async-decoded large images blank while scrolling. */}
        <img {...imgProps} srcSet={portSrcSet} alt="" decoding="sync" />
      </picture>
    </div>
  );
}
