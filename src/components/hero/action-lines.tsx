type ActionLinesProps = {
  d: string;
  className?: string;
  tone?: "ink" | "yellow";
};

export function ActionLines({ d, className, tone = "ink" }: ActionLinesProps) {
  return (
    <svg viewBox="0 0 40 40" overflow="visible" aria-hidden="true" focusable="false" className={className}>
      {tone === "yellow" ? (
        <>
          <path d={d} strokeWidth={8} strokeLinecap="round" className="fill-none stroke-ink" />
          <path d={d} strokeWidth={4.5} strokeLinecap="round" className="fill-none stroke-marigold" />
        </>
      ) : (
        <path d={d} strokeWidth={4} strokeLinecap="round" className="fill-none stroke-ink" />
      )}
    </svg>
  );
}
