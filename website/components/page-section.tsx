type Props = { id: string; heading: string; editTarget?: string; isWide?: boolean; children: React.ReactNode };

/** A home page section, with its heading beside the content or, when wide, above it. */
export function PageSection({ id, heading, editTarget, isWide = false, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      data-sanity={editTarget}
      className={`grid scroll-mt-8 gap-x-10 gap-y-6 ${isWide ? "lg:gap-y-10" : "lg:grid-cols-[1fr_3fr]"}`}
    >
      <h2 id={`${id}-heading`} className="font-display text-4xl leading-none text-balance sm:text-5xl">
        {heading}
      </h2>
      {children}
    </section>
  );
}
