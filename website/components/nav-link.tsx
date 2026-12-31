"use client";

import { usePathname } from "next/navigation";

import { PageLink } from "@/components/page-link";

type Props = { href: string; className: string; onClick?: () => void; children: React.ReactNode };

/** A page link that stays underlined while its page is open. */
export function NavLink({ href, className, onClick, children }: Props) {
  const isCurrent = usePathname() === href;

  return (
    <PageLink
      href={href}
      onClick={onClick}
      aria-current={isCurrent ? "page" : undefined}
      className={`${className} select-none hover:underline aria-[current=page]:underline`}
    >
      {children}
    </PageLink>
  );
}
