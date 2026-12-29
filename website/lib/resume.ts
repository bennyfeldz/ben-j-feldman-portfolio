import { plainText } from "@/lib/site";

/** Where the resume PDF is shown and downloaded, or null until one is uploaded. */
export function getResume(sanityUrl?: string | null) {
  const url = plainText(sanityUrl);
  if (!url) return null;

  return { href: "/resume", src: `/files/${url.split("/").at(-1)}`, downloadUrl: `${url}?dl=` };
}
