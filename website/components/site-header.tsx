import Link from "next/link";

import { ThemeToggle } from "@/components/theme-toggle";
import { initials } from "@/lib/site";

type Props = { name: string; links: { href: string; label: string }[] };

/** Initials linking home, page links, and the light and dark switch. */
export function SiteHeader({ name, links }: Props) {
  return (
    <header className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-x-8 gap-y-3 px-6 py-6 sm:px-10">
      <Link href="/" aria-label={`${name}, home page`} className="mr-auto font-display text-4xl leading-none">
        {initials(name)}
      </Link>
      {links.length > 0 && (
        <nav aria-label="Main" className="order-last w-full sm:order-none sm:w-auto">
          <ul className="flex flex-wrap gap-x-3 sm:justify-end sm:gap-x-8">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-block py-1.5 text-[0.9375rem] font-semibold decoration-2 underline-offset-4 hover:underline sm:text-lg"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <ThemeToggle />
    </header>
  );
}
