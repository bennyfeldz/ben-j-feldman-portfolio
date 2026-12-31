import { AgencyName, type Agency } from "@/components/agency-name";
import { Logo } from "@/components/logo";
import { PageLink } from "@/components/page-link";

type SocialLink = { _key: string; label?: string | null; url?: string | null };
type Props = {
  name: string;
  contactLink: { href: string; label: string } | null;
  agency?: Agency | null;
  socialLinks?: SocialLink[] | null;
};

const LINK = "inline-block py-1.5 text-lg font-semibold decoration-2 underline-offset-4 hover:underline";
const SMALL_LINK = "underline underline-offset-4 hover:decoration-2";

/** Initials linking home, contact and social links, the agency, the copyright line and the website credit. */
export function SiteFooter({ name, contactLink, agency, socialLinks }: Props) {
  const links = (socialLinks ?? []).filter(({ label, url }) => label && url);

  return (
    <footer className="mx-auto mt-10 w-full max-w-7xl px-6 pb-8 sm:px-10">
      <div className="flex flex-col justify-between gap-x-12 gap-y-5 border-t-2 border-ink pt-8 lg:flex-row lg:items-center">
        <Logo name={name} className="self-start" />
        {(contactLink || links.length > 0) && (
          <ul className="grid grid-cols-2 gap-x-8 gap-y-1 md:flex md:flex-wrap lg:justify-end">
            {contactLink && (
              <li>
                <PageLink href={contactLink.href} className={LINK}>
                  {contactLink.label}
                </PageLink>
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
      <div className="mt-8 flex flex-col justify-between gap-x-8 gap-y-2 lg:mt-6 lg:flex-row lg:*:first:flex-1 lg:*:last:flex-1 lg:*:last:text-right">
        {agency?.name && (
          <p>
            Represented by <AgencyName agency={agency} className={SMALL_LINK} />
          </p>
        )}
        <p className="max-lg:order-last">
          © {new Date().getFullYear()} {name}
        </p>
        <p>
          Website by{" "}
          <a href="https://ravisiontech.com" target="_blank" rel="noopener" className={SMALL_LINK}>
            Ravision Tech
          </a>
        </p>
      </div>
    </footer>
  );
}
