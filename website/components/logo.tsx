import { PageLink } from "@/components/page-link";
import { initials } from "@/lib/site";

type Props = { name: string; className?: string };

const FRAMES = 7;

/** The initials, linking home. Hovering whizzes a short strip of film past. */
export function Logo({ name, className = "" }: Props) {
  const letters = initials(name);

  return (
    <PageLink
      href="/"
      aria-label={`${letters === name ? name : `${letters}, ${name}`}, home page`}
      className={`group relative font-display text-5xl leading-none select-none ${className}`}
    >
      {letters}
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-x-6 -inset-y-3 overflow-hidden text-on-block opacity-0 transition-opacity duration-100 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        <span className="absolute inset-x-0 bottom-0 bg-sky motion-safe:group-hover:animate-reel motion-safe:group-focus-visible:animate-reel">
          {Array.from({ length: FRAMES }, (_, index) => (
            <span key={index} className="grid h-18 place-items-center">
              {letters}
            </span>
          ))}
          <span className="absolute inset-y-0 left-1.5 w-2.5 film-holes-down" />
          <span className="absolute inset-y-0 right-1.5 w-2.5 film-holes-down" />
        </span>
      </span>
    </PageLink>
  );
}
