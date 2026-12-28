type Props = { id: string; heading: string; editTarget?: string; children: React.ReactNode };

/** A reel's heading beside its player. */
export function ReelSection({ id, heading, editTarget, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      data-sanity={editTarget}
      className="grid scroll-mt-8 gap-x-10 gap-y-6 lg:grid-cols-[1fr_3fr]"
    >
      <h2 id={`${id}-heading`} className="font-display text-4xl leading-none text-balance sm:text-5xl">
        {heading}
      </h2>
      {children}
    </section>
  );
}
