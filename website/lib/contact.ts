import { plainText } from "@/lib/site";

type Settings = { email?: string | null; contactHeading?: string | null } | null;

export const MESSAGE_LIMIT = 1500;

/** The contact page's address, heading and email, or null until an email is added. */
export function getContact(settings: Settings) {
  const email = plainText(settings?.email);
  if (!email) return null;

  return { href: "/contact", heading: settings?.contactHeading || "Contact", email };
}
