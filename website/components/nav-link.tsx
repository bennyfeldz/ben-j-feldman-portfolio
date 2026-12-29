"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = { href: string; className: string; onClick?: () => void; children: React.ReactNode };

/** A page link that stays underlined while its page is open. */
export function NavLink({ href, className, onClick, children }: Props) {
  const isCurrent = usePathname() === href;

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isCurrent ? "page" : undefined}
      className={`${className} hover:underline aria-[current=page]:underline`}
    >
      {children}
    </Link>
  );
}
