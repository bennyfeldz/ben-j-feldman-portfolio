import { ImageResponse } from "next/og";
import sharp from "sharp";

import type { HomePage } from "@/lib/photos";
import { cropImage, longestWord } from "@/lib/site";

type Picture = { src: string; ratio: number };
type FilmCard = { heading: string; name: string; pictures: Picture[] };
type HeadshotCard = {
  heading: string;
  name?: string;
  tagline?: string;
  headshot: NonNullable<HomePage>["headshot"] | undefined;
};

export const CARD_SIZE = { width: 1200, height: 630 };
const HEADSHOT_SIZE = { width: 408, height: 510 };

const FONT_CSS = "https://fonts.googleapis.com/css2?family=Sofia+Sans+Extra+Condensed:wght@800";
// The dark theme's colors in globals.css.
const PAGE = "#4c4c4c";
const INK = "#dbdbdb";
const SKY = "#85c7f2";
const PHOTO_HEIGHT = 316;
const MAX_HEADING = 228;
const HOLES = Array.from({ length: 30 }, (_, index) => index);
const SIDE_HOLES = HOLES.slice(0, 13);

async function loadFont() {
  const css = await (await fetch(FONT_CSS, { cache: "force-cache" })).text();
  const url = css.match(/src: url\((.+?)\)/)?.[1];
  if (!url) throw new Error("The font for link previews wasn't found.");
  return (await fetch(url, { cache: "force-cache" })).arrayBuffer();
}

const holes = (
  <div style={{ display: "flex", justifyContent: "space-between", padding: "0 10px" }}>
    {HOLES.map((hole) => (
      <div key={hole} style={{ width: 20, height: 24, borderRadius: 5, background: PAGE }} />
    ))}
  </div>
);

async function toJpeg(card: React.ReactElement) {
  const png = new ImageResponse(card, {
    ...CARD_SIZE,
    fonts: [{ name: "Sofia", data: await loadFont(), weight: 800 }],
  });

  // A PNG of photos is too large for some apps to show.
  const jpeg = await sharp(await png.arrayBuffer())
    .jpeg({ quality: 85 })
    .toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { "Content-Type": "image/jpeg" } });
}

/** The address of a Sanity photo as a JPEG. */
export function jpegUrl(src: string, width?: number) {
  const url = new URL(src);
  // The preview generator can't read WebP or AVIF.
  url.searchParams.delete("auto");
  url.searchParams.set("fm", "jpg");
  if (width) url.searchParams.set("w", String(width));
  return url.href;
}

/** A link preview with a heading and name above a strip of film. */
export function filmCard({ heading, name, pictures }: FilmCard) {
  return toJpeg(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        paddingBottom: 40,
        background: PAGE,
        color: INK,
        fontFamily: "Sofia",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          padding: "16px 56px 0",
        }}
      >
        <div style={{ fontSize: 148, lineHeight: 1 }}>{heading}</div>
        <div style={{ fontSize: 68, lineHeight: 1 }}>{name}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, padding: "12px 0", background: SKY }}>
        {holes}
        <div style={{ display: "flex", gap: 14, paddingLeft: 14, height: PHOTO_HEIGHT, overflow: "hidden" }}>
          {pictures.map(({ src, ratio }) => (
            // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
            <img
              key={src}
              src={src}
              width={Math.round(PHOTO_HEIGHT * ratio)}
              height={PHOTO_HEIGHT}
              style={{ flexShrink: 0, objectFit: "cover", borderRadius: 4 }}
            />
          ))}
        </div>
        {holes}
      </div>
    </div>
  );
}

/** A link preview with large text beside the headshot. */
export function headshotCard({ heading, name, tagline, headshot }: HeadshotCard) {
  const { width, height } = HEADSHOT_SIZE;
  const photo = headshot?.asset ? jpegUrl(cropImage(headshot, width * 2, height * 2)) : undefined;

  return toJpeg(
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "0 96px 0 60px",
        background: PAGE,
        color: INK,
        fontFamily: "Sofia",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", width: photo ? 600 : "100%" }}>
        <div style={{ marginLeft: -6, fontSize: Math.min(MAX_HEADING, 1600 / longestWord(heading)), lineHeight: 0.87 }}>
          {heading}
        </div>
        {name && <div style={{ marginTop: 28, fontSize: 72, lineHeight: 1 }}>{name}</div>}
        {tagline && <div style={{ marginTop: 28, fontSize: 46, lineHeight: 1, color: SKY }}>{tagline}</div>}
      </div>
      {photo && (
        <div style={{ display: "flex", position: "relative", marginTop: -26, ...HEADSHOT_SIZE }}>
          <div
            style={{
              position: "absolute",
              top: 26,
              left: 26,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              justifyContent: "space-between",
              width: width + 22,
              height,
              padding: "10px 12px",
              background: SKY,
            }}
          >
            {SIDE_HOLES.map((hole) => (
              <div key={hole} style={{ width: 24, height: 20, borderRadius: 5, background: PAGE }} />
            ))}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src={photo} style={{ position: "absolute", top: 0, left: 0, ...HEADSHOT_SIZE }} />
        </div>
      )}
    </div>
  );
}
