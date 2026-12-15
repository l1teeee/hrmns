import Image, { type StaticImageData } from "next/image";

export function ReceiptRow({
  href,
  label,
  number,
  sticker,
  onNavigate,
}: {
  href: string;
  label: string;
  number: string;
  sticker: StaticImageData;
  onNavigate: () => void;
}) {
  return (
    <>
      <div aria-hidden="true" className="origin-left border-t-[3px] border-dotted border-ink" />
      <a
        href={href}
        onClick={onNavigate}
        className="group relative flex items-center gap-3 py-2.5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink receipt-top:py-3"
      >
        <span aria-hidden="true" className="w-6 shrink-0 font-mono text-[0.72rem] tracking-[0.1em]">
          {number}
        </span>
        <Image
          src={sticker}
          alt=""
          sizes="56px"
          className="pointer-events-none absolute left-7 top-1/2 size-12 -translate-y-1/2 -rotate-12 scale-0 object-contain motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-0 receipt-top:group-hover:scale-100 group-focus-visible:rotate-0 receipt-top:group-focus-visible:scale-100"
        />
        <span className="relative block py-[0.06em] font-display text-[min(2rem,7.5vw)] uppercase leading-none ink-worn motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out receipt-top:group-hover:translate-x-12 receipt-top:group-focus-visible:translate-x-12 receipt-top:text-[2.4rem]">
          {label}
        </span>
        <span
          aria-hidden="true"
          className="ml-auto grid size-8 shrink-0 place-items-center rounded-full bg-ink text-cream"
        >
          <svg
            viewBox="0 0 16 16"
            className="size-3.5 motion-safe:transition-transform motion-safe:duration-300 group-hover:rotate-45"
          >
            <path
              d="M4 12 12 4M6 4h6v6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </a>
    </>
  );
}
