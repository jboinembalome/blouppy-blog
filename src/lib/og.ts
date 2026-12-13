import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { join } from "node:path";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import satori from "satori";
import sharp from "sharp";
import { BlouppyIcon } from "../components/icons/svg/BlouppyIcon";
import { topicByName } from "../constants/topics";

// The image a shared link shows (Open Graph and Twitter), one per article,
// drawn at build time: the topic, the title and the reading time on the left,
// the article's illustration on the right, on the site's light background.
// Satori lays it out as SVG, sharp turns it into a JPEG.

const WIDTH = 1200;
const HEIGHT = 630;

// Satori reads neither woff2 nor variable fonts: the static Inter files.
const require = createRequire(import.meta.url);
const fontFile = (weight: number) => require.resolve(`@fontsource/inter/files/inter-latin-${weight}-normal.woff`);

let fonts: Promise<{ name: string; data: Buffer; weight: 400 | 600 | 800; style: "normal" }[]> | undefined;
const loadFonts = () =>
  (fonts ??= Promise.all(
    ([400, 600, 800] as const).map(async (weight) => ({
      name: "Inter",
      data: await readFile(fontFile(weight)),
      weight,
      style: "normal" as const,
    })),
  ));

const png = async (svg: string | Buffer, width: number) =>
  `data:image/png;base64,${(await sharp(Buffer.from(svg)).resize({ width }).png().toBuffer()).toString("base64")}`;

let logo: Promise<string> | undefined;
const loadLogo = () =>
  (logo ??= png(renderToStaticMarkup(React.createElement(BlouppyIcon, { xmlns: "http://www.w3.org/2000/svg" })), 112));

const illustration = async (topicName: string | undefined, variant: number | undefined) => {
  const topic = topicByName(topicName);
  if (!topic) return undefined;
  const index = variant && variant >= 1 && variant <= 3 ? variant : 1;
  // From the project root: the bundled module no longer sits beside public/.
  const file = join(
    process.cwd(),
    "public/img/illustrations",
    `${topic.illustrations ?? topic.slug}-${index}-light.svg`,
  );
  // Fitted in the frame (328 x 368 inside its padding), drawn at twice the size.
  const svg = await readFile(file);
  const { width = 1, height = 1 } = await sharp(svg).metadata();
  const scale = Math.min(328 / width, 368 / height);
  const fitted = { width: Math.round(width * scale), height: Math.round(height * scale) };
  return { src: await png(svg, fitted.width * 2), ...fitted };
};

// A small element builder: Satori takes React-like nodes.
type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: (Node | string | undefined)[]): Node => ({
  type,
  props: { style, children: children.filter((child) => child !== undefined) },
});

const titleSize = (title: string) => (title.length > 80 ? 50 : title.length > 55 ? 58 : 66);

export interface ShareImageInput {
  title: string;
  topic?: string;
  illustration?: number;
  readingTime: number;
}

export const renderShareImage = async ({ title, topic, illustration: variant, readingTime }: ShareImageInput) => {
  const [loadedFonts, logoSrc, pictureSrc] = await Promise.all([loadFonts(), loadLogo(), illustration(topic, variant)]);
  const found = topicByName(topic);

  const topicPill = found
    ? h(
        "div",
        {
          display: "flex",
          alignItems: "center",
          gap: 12,
          alignSelf: "flex-start",
          padding: "10px 22px 10px 14px",
          borderRadius: 999,
          background: "#ebebf9",
          color: "#5052a7",
          fontSize: 26,
          fontWeight: 600,
        },
        {
          type: "svg",
          props: {
            width: 28,
            height: 28,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: 2,
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: found.icon.map((d) => ({ type: "path", props: { d } })),
          },
        },
        found.name,
      )
    : undefined;

  const tree = h(
    "div",
    {
      width: WIDTH,
      height: HEIGHT,
      display: "flex",
      fontFamily: "Inter",
      background: "#ffffff",
      backgroundImage:
        "radial-gradient(circle at 0% 0%, rgba(255,193,163,0.55) 0%, rgba(255,255,255,0) 38%), radial-gradient(circle at 100% 0%, rgba(255,177,187,0.45) 0%, rgba(255,255,255,0) 32%), radial-gradient(circle at 100% 100%, rgba(175,193,238,0.55) 0%, rgba(255,255,255,0) 40%)",
      padding: "64px 72px",
      gap: 48,
    },
    h(
      "div",
      { display: "flex", flexDirection: "column", justifyContent: "space-between", width: 608, height: 502 },
      h(
        "div",
        { display: "flex", flexDirection: "column" },
        topicPill,
        h(
          "div",
          {
            display: "flex",
            marginTop: 36,
            fontSize: titleSize(title),
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: -1.5,
            color: "#18181b",
          },
          title,
        ),
      ),
      h(
        "div",
        { display: "flex", alignItems: "center", gap: 16 },
        { type: "img", props: { src: logoSrc, width: 56, height: 56 } },
        h("div", { display: "flex", fontSize: 30, fontWeight: 800, color: "#18181b" }, "Blouppy"),
        h(
          "div",
          { display: "flex", fontSize: 24, color: "#71717a", marginLeft: 8 },
          `blouppy.com · ${readingTime} min read`,
        ),
      ),
    ),
    pictureSrc
      ? h(
          "div",
          {
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            alignSelf: "center",
            flexShrink: 0,
            // Satori adds the padding to the size: 400 x 440 in all.
            width: 328,
            height: 368,
            padding: 36,
            borderRadius: 28,
            background: "#f5f5fc",
            border: "1px solid #e4e4e7",
          },
          { type: "img", props: { src: pictureSrc.src, width: pictureSrc.width, height: pictureSrc.height } },
        )
      : undefined,
  );

  const svg = await satori(tree as unknown as React.ReactNode, { width: WIDTH, height: HEIGHT, fonts: loadedFonts });
  return sharp(Buffer.from(svg)).jpeg({ quality: 88, mozjpeg: true }).toBuffer();
};
