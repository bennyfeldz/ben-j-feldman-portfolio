import type { StegaBranded } from "next-sanity";

import { plainText } from "@/lib/site";
import type { CREDITS_QUERY_RESULT } from "@/sanity.types";

type Credit = StegaBranded<CREDITS_QUERY_RESULT>[number];

const GROUPS = [
  { heading: "Theatre", formats: ["Stage Production"] },
  { heading: "Film", formats: ["Film", "Short Film", "Student Film"] },
  { heading: "TV and web", formats: ["TV", "Web Series"] },
  { heading: "Commercials and music videos", formats: ["Commercial", "Music Video"] },
];

function groupCredits(credits: Credit[]) {
  const headingFor = ({ format }: Credit) =>
    GROUPS.find(({ formats }) => formats.includes(plainText(format) ?? ""))?.heading ?? "Other work";

  return [...GROUPS.map(({ heading }) => heading), "Other work"]
    .map((heading) => ({ heading, credits: credits.filter((credit) => headingFor(credit) === heading) }))
    .filter((group) => group.credits.length > 0);
}

/** Shows and films grouped by type, each title joined to its role by dots like a theatre program. */
export function Credits({ credits }: { credits: Credit[] }) {
  const groups = groupCredits(credits);
  if (groups.length === 0) return null;

  const isSingle = groups.length === 1;

  return (
    <div className={`mb-12 grid gap-x-16 gap-y-10 lg:mb-16 ${isSingle ? "" : "md:grid-cols-2"}`}>
      {groups.map(({ heading, credits }) => (
        <section key={heading}>
          <h2 className="font-display text-5xl leading-none">{heading}</h2>
          <ul className={`mt-5 grid gap-x-16 gap-y-4 text-lg leading-snug ${isSingle ? "md:grid-cols-2" : ""}`}>
            {credits.map(({ _id, title, role, company, location, director }) => (
              <li key={_id}>
                <p className="flex flex-wrap items-baseline gap-x-2">
                  <span className="font-semibold">{title}</span>
                  {role && (
                    <>
                      <span className="sr-only"> as </span>
                      <span aria-hidden className="min-w-6 flex-1 border-b-2 border-dotted border-ink" />
                      <span className="ml-auto text-right">{role}</span>
                    </>
                  )}
                </p>
                {(location || company) && <p className="text-base">{[location, company].filter(Boolean).join(", ")}</p>}
                {director && <p className="text-base">Directed by {director}</p>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
