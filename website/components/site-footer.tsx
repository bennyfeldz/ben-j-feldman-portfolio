import Link from "next/link";

import { initials } from "@/lib/site";

type SocialLink = { _key: string; label?: string | null; url?: string | null };
type Props = { name: string; email?: string; emailLabel: string; socialLinks?: SocialLink[] | null };

const LINK = "inline-block py-1.5 text-lg font-semibold decoration-2 underline-offset-4 hover:underline";

/** Initials linking home, contact and social links, the copyright line and the website credit. */
export function SiteFooter({ name, email, emailLabel, socialLinks }: Props) {
  const links = (socialLinks ?? []).filter(({ label, url }) => label && url);

  return (
    <footer className="mx-auto mt-10 w-full max-w-7xl px-6 pb-8 sm:px-10">
      <div className="flex flex-col justify-between gap-x-12 gap-y-5 border-t-2 border-ink pt-8 lg:flex-row lg:items-center">
        <Link href="/" aria-label={`${name}, home page`} className="self-start font-display text-5xl leading-none">
          {initials(name)}
        </Link>
        {(email || links.length > 0) && (
          <ul className="flex flex-wrap gap-x-8 lg:justify-end">
            {email && (
              <li>
                <a href={`mailto:${email}`} className={LINK}>
                  {emailLabel}
                </a>
              </li>
            )}
            {links.map(({ _key, label, url }) => (
              <li key={_key}>
                <a href={url ?? undefined} target="_blank" rel="me noopener" className={LINK}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="mt-6 flex flex-wrap justify-between gap-x-8 gap-y-1">
        <p>
          © {new Date().getFullYear()} {name}
        </p>
        <p>
          Website by{" "}
          <a
            href="https://ravisiontech.com"
            target="_blank"
            rel="noopener"
            className="underline underline-offset-4 hover:decoration-2"
          >
            Ravision Tech
          </a>
        </p>
      </div>
    </footer>
  );
}
