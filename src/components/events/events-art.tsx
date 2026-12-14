import type { Art } from "./events-layout";

export function EventArt({ art }: { art: Art }) {
  switch (art) {
    case "vinyl":
      return (
        <>
          <span className="events-record events-record-a" />
          <span className="events-record events-record-b" />
        </>
      );
    case "speakers":
      return (
        <svg viewBox="0 0 100 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="events-speakers">
          <rect x="30" y="10" width="48" height="52" rx="2" />
          <circle cx="54" cy="36" r="17" className="events-speakers-cut" />
          <circle cx="54" cy="36" r="11" />
          <circle cx="54" cy="36" r="4" className="events-speakers-cut" />
          <rect x="12" y="66" width="74" height="88" rx="3" />
          <circle cx="49" cy="84" r="9" className="events-speakers-cut" />
          <circle cx="49" cy="84" r="4.5" />
          <circle cx="49" cy="124" r="24" className="events-speakers-cut" />
          <circle cx="49" cy="124" r="17" />
          <circle cx="49" cy="124" r="10" className="events-speakers-cut" />
          <circle cx="49" cy="124" r="5" />
        </svg>
      );
    case "swirl":
      return <span className="events-swirl" />;
    case "waves":
      return (
        <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="events-waves">
          <path d="M0,100 L0,84 C14,80 26,84 38,90 C48,95 58,94 66,88 L70,100 Z" fill="#7d98e6" />
          <path d="M0,100 L0,62 C10,58 18,50 24,40 C32,26 46,14 62,12 C78,10 92,18 96,32 C99,42 94,52 85,54 C77,56 70,50 72,43 C74,37 81,36 84,40 C82,31 71,27 62,31 C50,36 44,50 46,64 C48,78 60,88 76,90 C86,91 94,88 100,84 L100,100 Z" fill="#1d47c8" />
          <g fill="none" stroke="#efe8d6" strokeWidth="1.6" strokeLinecap="round">
            <path d="M4,70 C14,64 22,54 28,44 C36,30 48,21 62,18" />
            <path d="M8,80 C20,72 28,60 34,50 C42,36 52,28 64,25" />
            <path d="M12,90 C24,82 32,70 38,58 C44,46 52,38 60,35" />
            <path d="M66,17 C79,16 89,23 91,33" />
            <path d="M64,24 C74,23 82,28 85,35" />
          </g>
        </svg>
      );
    case "sunburst":
      return null;
  }
}
