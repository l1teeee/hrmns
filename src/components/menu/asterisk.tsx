import type { CSSProperties } from "react";

type AsteriskProps = {
  className?: string;
  style?: CSSProperties;
};

export function Asterisk({ className, style }: AsteriskProps) {
  return (
    <svg viewBox="-50 -50 100 100" overflow="visible" aria-hidden="true" focusable="false" className={className} style={style}>
      <path d="M0 -44V44M-44 0H44M-31 -31L31 31M-31 31L31 -31" className="fill-none stroke-current" strokeWidth={8} strokeLinecap="round" />
    </svg>
  );
}
