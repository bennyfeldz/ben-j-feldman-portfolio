type SocialLink = { _key: string; label?: string | null; url?: string | null };
type Props = { name: string; socialLinks?: SocialLink[] | null };

/** Social links and the copyright line. */
export function SiteFooter({ name, socialLinks }: Props) {
  const links = (socialLinks ?? []).filter(({ label, url }) => label && url);

  return (
    <footer className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-10 gap-y-4 px-6 py-8 sm:px-10">
      {links.length > 0 && (
        <ul className="flex flex-wrap gap-x-7 gap-y-2">
          {links.map(({ _key, label, url }) => (
            <li key={_key}>
              <a
                href={url ?? undefined}
                target="_blank"
                rel="me noopener"
                className="inline-block py-1.5 font-semibold underline decoration-2 underline-offset-4 hover:decoration-4"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
      <p className="text-soft-ink">
        © {new Date().getFullYear()} {name}
      </p>
    </footer>
  );
}
