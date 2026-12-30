"use client";

import type { ComponentProps } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/** A link to the home page that scrolls to the top when you're already there. */
export function HomeLink(props: Omit<ComponentProps<typeof Link>, "href" | "onNavigate">) {
  const isHome = usePathname() === "/";

  return <Link href="/" onNavigate={() => isHome && window.scrollTo({ top: 0 })} {...props} />;
}
