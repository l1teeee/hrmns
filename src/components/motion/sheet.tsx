import type { ReactNode } from "react";

type SheetProps = {
  children: ReactNode;
};

// Reserve a stable scroll distance. The poster inside can still expand to 100dvh
// as Chrome hides its toolbars without moving the start of the next section.
export function Sheet({ children }: SheetProps) {
  return (
    <div data-wipe-sheet className="relative z-10 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh">
      {children}
    </div>
  );
}
