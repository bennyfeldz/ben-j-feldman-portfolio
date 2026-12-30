import { plainText } from "@/lib/site";

type Props = { name: string; editTarget?: string };

/** Roughly how wide a word is, counted in average letters. */
const wordWidth = (word: string) =>
  [...word].reduce((width, letter) => width + (/[mw]/i.test(letter) ? 1.5 : /[ijl.,'’]/i.test(letter) ? 0.55 : 1), 0);

/** The page's main heading, sized so the longest word of the name fills the space. */
export function PosterName({ name, editTarget }: Props) {
  const longestWord = Math.max(...(plainText(name) ?? name).split(/\s+/).map(wordWidth));

  return (
    <div className="@container">
      <h1
        data-sanity={editTarget}
        style={{ "--letters": longestWord } as React.CSSProperties}
        className="-ml-[0.03em] font-display text-[length:min(14.5rem,30svh,280cqw/var(--letters))] leading-[0.87] text-balance"
      >
        {name}
      </h1>
    </div>
  );
}
