import { getImageProps } from "next/image";
import paperTall from "@/assets/menu/paper-tall.webp";
import paperWide from "@/assets/menu/paper-wide.webp";

// Covers the whole section, padding included, so the torn paper edge sits on it, as in the other sections.
export function MenuPaper() {
  const common = { alt: "", sizes: "100vw" };
  const {
    props: { srcSet: wideSrcSet },
  } = getImageProps({ ...common, src: paperWide });
  const {
    props: { srcSet: tallSrcSet, ...imgProps },
  } = getImageProps({ ...common, src: paperTall });

  return (
    <picture className="absolute inset-0 -z-10 block">
      <source media="(min-width: 64rem)" srcSet={wideSrcSet} />
      <img {...imgProps} srcSet={tallSrcSet} alt="" decoding="sync" className="block size-full object-cover" />
    </picture>
  );
}
