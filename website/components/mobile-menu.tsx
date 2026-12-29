"use client";

import { useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";

import { NavLink } from "@/components/nav-link";

type Props = { links: { href: string; label: string }[] };

const CONTROL = "grid size-11 cursor-pointer place-items-center";
const WIDE_SCREEN = "(min-width: 48rem)";

/** A menu button for narrow screens that opens the page links full screen. */
export function MobileMenu({ links }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  // An open menu would block the page once a wider screen hides it.
  useEffect(() => {
    const wideScreen = window.matchMedia(WIDE_SCREEN);
    wideScreen.addEventListener("change", close);
    return () => wideScreen.removeEventListener("change", close);
  }, []);

  return (
    <div className="-mr-2.5 md:hidden">
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className={CONTROL}
      >
        <Menu aria-hidden className="size-7" />
      </button>

      <dialog
        ref={dialog}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-page px-6 py-3.5 text-ink transition-opacity duration-200 sm:px-10 starting:open:opacity-0"
      >
        <button type="button" aria-label="Close menu" onClick={close} className={`${CONTROL} -mr-2.5 ml-auto`}>
          <X aria-hidden className="size-7" />
        </button>
        <nav aria-label="Main" className="mt-8">
          <ul className="grid gap-4">
            {links.map(({ href, label }) => (
              <li key={href}>
                <NavLink
                  href={href}
                  onClick={close}
                  className="block py-2 font-display text-7xl leading-none decoration-4 underline-offset-8"
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </div>
  );
}
