# Ben J. Feldman

The website of Ben J. Feldman, actor and voiceover artist.

Designed and built by [Ravision Tech](https://ravisiontech.com).

## Editing the Site

Everything on the site is edited in the Studio. No code needed.

1. Open the [Studio](https://benjfeldman.sanity.studio) and sign in.
2. In **Edit website**, click any text or photo on the page to change it.
3. Press **Publish** to make the change live.

You can also find everything in a list under **All content**:

| Page              | What's there                                                                                       |
| ----------------- | -------------------------------------------------------------------------------------------------- |
| Home page         | Name, headshot, tagline, intro, link text and reels                                                |
| Gallery           | Photos that aren't from a show or film                                                             |
| Shows and films   | Title, role, company, location, director, date and photos, used for the gallery and resume credits |
| Videos            | YouTube channel link, used to show the latest videos                                               |
| Contact and links | Email, phone, agency, contact page, resume, social links, and how Google shows and recognizes you  |

The **Media** tab shows every photo and file you've uploaded.

Reels, photos and links appear once they're filled in.

The picture shown when someone shares a link is made for you, and updates after you publish a change. Apps may keep
showing the old one for a while. To use your
own for the home page, add it under **Google and link previews** in **Contact and links**.

## Running It Locally

You'll need [Node.js](https://nodejs.org) 22.21 or newer and [pnpm](https://pnpm.io).

```bash
pnpm install
cp website/.env.example website/.env.local
pnpm dev
```

The site runs at http://localhost:3000 and the Studio at http://localhost:3333.

To use **Edit website** locally, create a Viewer token that can read drafts at https://sanity.io/manage and add it to
`website/.env.local` as `SANITY_API_READ_TOKEN`.

### Contact Form

Messages from the contact page are sent with [Resend](https://resend.com) to the email in **Contact and links**.

1. In Resend, verify `benjfeldman.com`, which messages are sent from.
2. Create a template with the alias `portfolio-contact` and the subject `Message from {{{SENDER_NAME}}}`, using
   the HTML in `website/emails/contact-message.html`. Add the variables `SENDER_NAME`, `SENDER_EMAIL`, `MESSAGE`
   and `SENDER_PHONE` (with the fallback `No phone number given`), then publish it.
3. Create an API key with sending access and add it to `website/.env.local` as `RESEND_API_KEY`.

> [!TIP]
> To get the messages yourself while testing, set `CONTACT_FORM_RECIPIENT` to your email. Leave it out on the live site.

## Project Structure

```
website/    # The public site, built with Next.js
studio/     # The editor, built with Sanity Studio
```

The site's colors are at the top of `website/app/globals.css`, and the Studio's fields are in `studio/schemaTypes`. Link
previews have their own copy of the colors in `website/lib/share-card.tsx`.

## Commands

| Command              | What it does                                               |
| -------------------- | ---------------------------------------------------------- |
| `pnpm dev`           | Run the site and the Studio                                |
| `pnpm build`         | Build the site for production                              |
| `pnpm lint`          | Check code style (`pnpm lint:fix` to fix)                  |
| `pnpm typecheck`     | Check types                                                |
| `pnpm format`        | Format every file                                          |
| `pnpm typegen`       | Update the generated types after changing a field or query |
| `pnpm deploy:studio` | Publish the Studio by hand (see [Going Live](#going-live)) |

## Going Live

The site runs on [Vercel](https://vercel.com) and the Studio on Sanity, at https://benjfeldman.sanity.studio. Each time
the live site deploys, the Studio is updated too. Preview deploys leave it alone.

1. Import the project into Vercel with `website` as the Root Directory. In the Root Directory settings, set **Skip
   deployment** to **Disabled** so changes to the Studio deploy too.
2. Add the variables from `website/.env.example`, leaving out `CONTACT_FORM_RECIPIENT`. Set `NEXT_PUBLIC_SITE_URL` to the
   site's address, not localhost, and `NEXT_PUBLIC_SANITY_STUDIO_URL` to the Studio's.
3. Create a Deploy Studio token at https://sanity.io/manage and add it as `SANITY_AUTH_TOKEN`, for Production only.
4. Add the site's address to the CORS origins at https://sanity.io/manage, without allowing credentials.
5. To count visitors, add a [Google Analytics](https://analytics.google.com) measurement ID as
   `NEXT_PUBLIC_GA_MEASUREMENT_ID`, for Production only.
6. Add the site to [Google Search Console](https://search.google.com/search-console) and submit `sitemap.xml`.

> [!WARNING]
> If you publish the Studio by hand, include the site's address. Otherwise **Edit website** opens localhost for everyone.
>
> ```bash
> SANITY_STUDIO_PREVIEW_URL=https://benjfeldman.com pnpm deploy:studio
> ```
