const STAR_PATH = "M50 4C54 36 64 46 96 50C64 54 54 64 50 96C46 64 36 54 4 50C36 46 46 36 50 4Z";

type StarProps = {
  className?: string;
};

export function Star({ className }: StarProps) {
  return (
    <svg viewBox="0 0 100 100" overflow="visible" aria-hidden="true" focusable="false" className={className}>
      <path d={STAR_PATH} className="fill-paper stroke-paper" strokeWidth={32} strokeLinejoin="round" />
      <path d={STAR_PATH} className="fill-butter stroke-ink" strokeWidth={6} strokeLinejoin="round" />
    </svg>
  );
}
