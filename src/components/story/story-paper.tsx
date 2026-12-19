import { getImageProps } from "next/image";
import agedPaperTall from "@/assets/story/aged-paper-tall.webp";
import agedPaperWide from "@/assets/story/aged-paper.webp";

// Portrait screens get their own sheet: cropped to a tall section, the wide sheet's centre fold reads as a seam.
export function StoryPaper() {
  const common = { alt: "", sizes: "100vw" };
  const {
    props: { srcSet: wideSrcSet },
  } = getImageProps({ ...common, src: agedPaperWide });
  const {
    props: { srcSet: tallSrcSet, ...imgProps },
  } = getImageProps({ ...common, src: agedPaperTall });

  return (
    <picture className="absolute inset-0 -z-20 block">
      <source media="(orientation: landscape)" srcSet={wideSrcSet} />
      <img {...imgProps} srcSet={tallSrcSet} alt="" decoding="sync" className="block size-full object-cover" />
    </picture>
  );
}
