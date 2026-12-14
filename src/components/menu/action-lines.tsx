const PATHS = {
  left: "M58 40L12 14M60 66H6M58 92L12 118",
  right: "M6 40L52 14M4 66H58M6 92L52 118",
} as const;

type ActionLinesProps = {
  side: keyof typeof PATHS;
  className?: string;
};

export function ActionLines({ side, className }: ActionLinesProps) {
  return (
    <svg viewBox="0 0 64 128" overflow="visible" aria-hidden="true" focusable="false" className={className}>
      <path d={PATHS[side]} className="fill-none stroke-current" strokeWidth={9} strokeLinecap="round" />
    </svg>
  );
}
