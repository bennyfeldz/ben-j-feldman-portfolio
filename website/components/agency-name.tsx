export type Agency = { name?: string | null; url?: string | null };

/** The agency's name, linked to its website if there is one. */
export function AgencyName({ agency: { name, url }, className }: { agency: Agency; className: string }) {
  if (!url) return name;

  return (
    <a href={url} target="_blank" rel="noopener" className={className}>
      {name}
    </a>
  );
}
