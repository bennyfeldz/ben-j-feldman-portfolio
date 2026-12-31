"use client";

import type { ComponentProps } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = Omit<ComponentProps<typeof Link>, "href" | "onNavigate"> & { href: string };

/** A link to a page that scrolls to the top when you're already there. */
export function PageLink({ href, ...props }: Props) {
  const isCurrent = usePathname() === href;

  return <Link href={href} onNavigate={() => isCurrent && window.scrollTo({ top: 0 })} {...props} />;
}
