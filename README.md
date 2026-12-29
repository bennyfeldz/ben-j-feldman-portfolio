# Ben J. Feldman

The website of Ben J. Feldman, actor and voiceover artist.

## Editing the Site

Everything on the site is edited in the Studio. No code needed.

1. Open the Studio and sign in.
2. In **Edit website**, click any text or photo on the page to change it.
3. Press **Publish** to make the change live.

You can also find everything in a list under **All content**:

| Page              | What's there                                                  |
| ----------------- | ------------------------------------------------------------- |
| Home page         | Name, headshot, tagline, intro, button text and reels         |
| Gallery           | Photos                                                        |
| Shows and films   | Title, role, location and date, used to group photos          |
| Contact and links | Email, resume, social links, and how the site looks on Google |

The **Media** tab shows every photo and file you've uploaded.

Buttons, reels, photos and social links appear once they're filled in.

## Running It Locally

You'll need [Node.js](https://nodejs.org) 22 or newer and [pnpm](https://pnpm.io).

```bash
pnpm install
cp website/.env.example website/.env.local
pnpm dev
```

The site runs at http://localhost:3000 and the Studio at http://localhost:3333.

To use **Edit website** locally, create a Viewer token that can read drafts at https://sanity.io/manage and add it to
`website/.env.local` as `SANITY_API_READ_TOKEN`.

## Project Structure

```
website/    # The public site, built with Next.js
studio/     # The editor, built with Sanity Studio
```

The site's colors are at the top of `website/app/globals.css`, and the Studio's fields are in `studio/schemaTypes`.

## Commands

| Command              | What it does                                               |
| -------------------- | ---------------------------------------------------------- |
| `pnpm dev`           | Run the site and the Studio                                |
| `pnpm build`         | Build the site for production                              |
| `pnpm lint`          | Check code style (`pnpm lint:fix` to fix)                  |
| `pnpm typecheck`     | Check types                                                |
| `pnpm format`        | Format every file                                          |
| `pnpm typegen`       | Update the generated types after changing a field or query |
| `pnpm deploy:studio` | Publish the Studio                                         |

## Going Live

1. Set `NEXT_PUBLIC_SITE_URL` to the site's address and `NEXT_PUBLIC_SANITY_STUDIO_URL` to the Studio's.
2. Set `SANITY_STUDIO_PREVIEW_URL` to the site's address when deploying the Studio.
3. Add the site's address to the CORS origins at https://sanity.io/manage, with credentials allowed.
