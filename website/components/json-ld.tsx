type Props = { schema: object | object[] };

const serialise = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");

/** Structured data for search engines. */
export function JsonLd({ schema }: Props) {
  const document = Array.isArray(schema)
    ? { "@context": "https://schema.org", "@graph": schema }
    : { "@context": "https://schema.org", ...schema };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serialise(document) }} />;
}
