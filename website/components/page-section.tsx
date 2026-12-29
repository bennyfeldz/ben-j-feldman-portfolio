type Props = { id: string; heading: string; editTarget?: string; children: React.ReactNode };

/** A home page section with its heading above the content. */
export function PageSection({ id, heading, editTarget, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      data-sanity={editTarget}
      className="grid scroll-mt-8 gap-6 lg:gap-10"
    >
      <h2 id={`${id}-heading`} className="font-display text-4xl leading-none text-balance sm:text-5xl">
        {heading}
      </h2>
      {children}
    </section>
  );
}
