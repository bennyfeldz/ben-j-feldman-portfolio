import { longestWord, plainText } from "@/lib/site";

type Props = { name: string; editTarget?: string };

/** The page's main heading, sized so the longest word of the name fills the space. */
export function PosterName({ name, editTarget }: Props) {
  const letters = longestWord(plainText(name) ?? name);

  return (
    <div className="@container">
      <h1
        data-sanity={editTarget}
        style={{ "--letters": letters } as React.CSSProperties}
        className="-ml-[0.03em] font-display text-[length:min(14.5rem,30svh,280cqw/var(--letters))] leading-[0.87] text-balance"
      >
        {name}
      </h1>
    </div>
  );
}
