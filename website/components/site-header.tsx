import Link from "next/link";

import { ThemeToggle } from "@/components/theme-toggle";
import { initials } from "@/lib/site";

type Props = { name: string };

/** Initials linking home, and the light and dark switch. */
export function SiteHeader({ name }: Props) {
  return (
    <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 sm:px-10">
      <Link href="/" aria-label={`${name}, home page`} className="font-display text-4xl leading-none">
        {initials(name)}
      </Link>
      <ThemeToggle />
    </header>
  );
}
