import type { StaticImageData } from "next/image";

type MenuPrintProps = {
  sheet: StaticImageData;
  x: number;
  y: number;
  width: number;
  height: number;
};

// The viewBox crops a single impression from the original lettering sheet.
export function MenuPrint({ sheet, x, y, width, height }: MenuPrintProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={`${x} ${y} ${width} ${height}`}
      className="pointer-events-none block h-auto w-full"
    >
      <image href={sheet.src} width={sheet.width} height={sheet.height} />
    </svg>
  );
}
