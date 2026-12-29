import Link from "next/link";

import { initials } from "@/lib/site";

type Props = { name: string; className?: string };

const COUNTDOWN = [3, 2, 1];
const FRAME = "relative grid h-18 place-items-center border-y border-charcoal/30";

/** The initials, linking home. Hovering runs an old film countdown through them. */
export function Logo({ name, className = "" }: Props) {
  const letters = initials(name);

  return (
    <Link
      href="/"
      aria-label={`${name}, home page`}
      className={`group relative font-display text-5xl leading-none ${className}`}
    >
      {letters}
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-x-6 -inset-y-3 overflow-hidden text-charcoal opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        <span className="relative block bg-sky motion-safe:group-hover:animate-countdown motion-safe:group-focus-visible:animate-countdown">
          <span className={FRAME}>{letters}</span>
          {COUNTDOWN.map((number) => (
            <span key={number} className={`${FRAME} text-4xl`}>
              <span className="absolute size-14 rounded-full border-2 border-charcoal" />
              <span className="absolute inset-x-5 top-1/2 h-px bg-charcoal/40" />
              <span className="absolute inset-y-0 left-1/2 w-px bg-charcoal/40" />
              <span className="relative">{number}</span>
            </span>
          ))}
          <span className={FRAME}>{letters}</span>
          <span className="absolute inset-y-0 left-1.5 w-2.5 film-holes-down" />
          <span className="absolute inset-y-0 right-1.5 w-2.5 film-holes-down" />
        </span>
      </span>
    </Link>
  );
}
