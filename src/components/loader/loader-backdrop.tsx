import clsx from "clsx";
import { getImageProps } from "next/image";
import { LoaderDecor } from "./loader-decor";
import type { LoaderBackdropImages, LoaderDecorItem } from "./loader-sequence";

export function LoaderBackdrop({
  images,
  decor,
  active,
  first,
}: {
  images: LoaderBackdropImages;
  decor?: readonly LoaderDecorItem[];
  active: boolean;
  first: boolean;
}) {
  const common = {
    alt: "",
    sizes: "100vw",
    loading: "eager" as const,
    fetchPriority: first ? ("high" as const) : ("auto" as const),
  };
  const {
    props: { srcSet: landSrcSet },
  } = getImageProps({ ...common, src: images.land });
  const {
    props: { srcSet: portSrcSet, ...imgProps },
  } = getImageProps({ ...common, src: images.port });

  return (
    <div data-active={active || undefined} className={clsx("absolute inset-0", !active && "invisible")}>
      <picture className={clsx("absolute inset-0 block", decor && "loader-camera")}>
        <source media="(orientation: landscape)" srcSet={landSrcSet} />
        <img {...imgProps} srcSet={portSrcSet} alt="" className="block size-full object-cover" />
      </picture>
      {decor && <LoaderDecor items={decor} first={first} />}
    </div>
  );
}
