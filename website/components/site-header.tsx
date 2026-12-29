import Link from "next/link";

import { MobileMenu } from "@/components/mobile-menu";
import { NavLink } from "@/components/nav-link";
import { ThemeToggle } from "@/components/theme-toggle";
import { initials } from "@/lib/site";

type Props = { name: string; links: { href: string; label: string }[] };

/** The bar pinned to the top: initials linking home, page links, and the light and dark switch. */
export function SiteHeader({ name, links }: Props) {
  return (
    <header className="sticky top-0 z-10 lift-on-scroll bg-page theme-fade">
      <div className="mx-auto flex w-full max-w-7xl items-center gap-x-3 px-6 py-3 sm:px-10 md:gap-x-8">
        <Link href="/" aria-label={`${name}, home page`} className="mr-auto font-display text-5xl leading-none">
          {initials(name)}
        </Link>
        {links.length > 0 && (
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex flex-wrap justify-end gap-x-8">
              {links.map(({ href, label }) => (
                <li key={href}>
                  <NavLink
                    href={href}
                    className="inline-block py-1.5 text-lg font-semibold decoration-2 underline-offset-4"
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <ThemeToggle />
        {links.length > 0 && <MobileMenu links={links} />}
      </div>
    </header>
  );
}
