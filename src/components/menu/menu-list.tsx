import index from "@/assets/menu/poster-index.webp";
import { MenuPrint } from "./menu-print";

const ROWS = [
  { name: "Ceviches", y: 0, height: 83 },
  { name: "Tostadas", y: 83, height: 92 },
  { name: "Especiales", y: 175, height: 92 },
  { name: "Tragos", y: 267, height: 90 },
] as const;

export function MenuList() {
  return (
    <ol className="menu-poster-rows">
      {ROWS.map(({ name, y, height }) => (
        <li key={name}>
          <span className="sr-only">{name}</span>
          <MenuPrint sheet={index} x={0} y={y} width={293} height={height} />
        </li>
      ))}
    </ol>
  );
}
