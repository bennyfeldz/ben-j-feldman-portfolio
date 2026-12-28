# Ben J. Feldman

Ben's acting portfolio. A Next.js site backed by Sanity, so Ben can change every word and photo himself.

## Layout

A pnpm workspace with two apps:

```
website/    # Next.js (App Router), the public site
studio/     # Sanity Studio, where Ben edits
```

## Getting Started

```bash
pnpm install
cp website/.env.example website/.env.local
pnpm dev             # site on :3000 and Studio on :3333
```

Click-to-edit in the Studio needs `SANITY_API_READ_TOKEN` in `website/.env.local`. Create a Viewer token at
https://sanity.io/manage.

## Commands

```bash
pnpm dev:web         # just the site
pnpm dev:studio      # just the Studio
pnpm build           # production build of the site
pnpm typegen         # regenerate website/sanity.types.ts
pnpm typecheck       # tsc across both apps
pnpm lint            # eslint across both apps (lint:fix to fix)
pnpm format          # prettier across the repo
pnpm deploy:studio   # publish the Studio
```

## Content

| Studio item       | What Ben edits there                                          |
| ----------------- | ------------------------------------------------------------- |
| Home page         | Name, headshot, what he does, intro, button wording           |
| Contact and links | Email, resume PDF, social links, Google title and description |

Anything left empty is hidden on the site or falls back to a default.

## Good to Know

- After changing a schema or a query, run `pnpm typegen`.
- Colors live at the top of `website/app/globals.css`. There is no Tailwind config file.
- In production, set `NEXT_PUBLIC_SITE_URL` to the real domain, `NEXT_PUBLIC_SANITY_STUDIO_URL` to the deployed Studio,
  and `SANITY_STUDIO_PREVIEW_URL` to the live site. Then add the domain to the project's CORS origins in Sanity.
