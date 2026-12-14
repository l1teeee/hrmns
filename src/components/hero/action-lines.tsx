type ActionLinesProps = {
  d: string;
  className?: string;
};

export function ActionLines({ d, className }: ActionLinesProps) {
  return (
    <svg viewBox="0 0 40 40" overflow="visible" aria-hidden="true" focusable="false" className={className}>
      <path d={d} strokeWidth={4} strokeLinecap="round" className="fill-none stroke-ink" />
    </svg>
  );
}
