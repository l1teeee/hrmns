import type { Art } from "./events-layout";

export function EventsTitle() {
  return (
    <svg viewBox="18 3 482 206" aria-hidden="true" className="events-title-art">
      <path d="M55 22 113 22Q115 22 114 25L110 49 83 52 76 86 102 80Q104 79 103 84L97 115 72 122 64 170 99 152Q104 149 102 155L95 186Q53 195 24 206 20 208 21 203Z" />
      <path d="M117 22 144 22Q146 22 145 27L138 122 164 22 183 21Q186 21 184 26L142 186Q141 188 137 188L113 187Z" />
      <path d="M189 21 230 20Q234 20 233 23L229 46 204 48 199 75 222 68Q225 67 223 74L219 99 193 106 187 147 214 131Q219 128 218 134L212 177 161 186Q158 187 159 181Z" />
      <path d="M237 20 257 20Q260 20 260 24L270 90 279 20 298 18Q303 18 301 24L283 168 264 172 249 123 240 174 219 178Z" />
      <path d="M306 18 358 15Q363 15 361 19L354 44 338 47 320 171 298 171Q296 171 297 166L316 48 300 49Z" />
      <path fillRule="evenodd" d="M393 13C417 9 426 17 421 45L404 146C399 175 389 185 366 182 345 179 332 171 335 150L352 54C357 28 368 15 393 13ZM389 33C385 34 383 42 381 51L365 135C362 148 370 145 373 134L392 47C394 38 393 32 389 33Z" />
      <path d="M468 6C490 4 501 13 496 34L490 67 463 64 467 38Q469 27 464 28 459 28 457 38L451 64Q449 72 455 76L474 87Q491 95 486 115L479 159C474 186 461 195 437 193 414 191 403 180 407 160L415 112 442 117 436 151Q434 163 439 163 445 164 447 153L453 121Q454 113 448 109L429 98Q415 90 419 70L426 35C430 15 444 8 468 6Z" />
    </svg>
  );
}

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
    case "ticket":
      return (
        <svg viewBox="0 0 250 100" aria-hidden="true" className="events-ticket">
          <line x1="70" y1="6" x2="70" y2="94" className="events-ticket-perf" />
          <text x="35" y="50" textAnchor="middle" dominantBaseline="middle" transform="rotate(-90 35 50)" className="events-ticket-stub">Nº 000567</text>
          <text x="160" y="26" textAnchor="middle" className="events-ticket-kicker">Admite uno</text>
          <text x="160" y="68" textAnchor="middle" className="events-ticket-name">HNOS</text>
          <text x="160" y="88" textAnchor="middle" className="events-ticket-kicker">Ceviches atrevidos</text>
        </svg>
      );
    case "sunburst":
      return null;
  }
}
