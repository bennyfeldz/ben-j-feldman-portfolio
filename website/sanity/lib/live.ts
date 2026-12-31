import { defineLive } from "next-sanity/live";

import { client } from "./client";
import { token } from "./token";

export const { sanityFetch, SanityLive } = defineLive({
  client,
  serverToken: token,
  browserToken: token,
});

/** Fetches published content only, and refreshes when new changes are published. */
export const fetchPublished = async <const Query extends string>(query: Query) =>
  (await sanityFetch({ query, perspective: "published", stega: false })).data;
