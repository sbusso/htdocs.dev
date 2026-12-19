import satori, { type SatoriOptions } from "satori";
import { Resvg } from "@resvg/resvg-js";
import { type CollectionEntry } from "astro:content";
import postOgImage from "./og-templates/post";
import siteOgImage from "./og-templates/site";

import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

// Satori needs static font faces. Resolve the same families used in the journal locally.
const resolveFont = createRequire(import.meta.url).resolve;
const options: SatoriOptions = {
  width: 1200,
  height: 630,
  embedFont: true,
  fonts: [
    {
      name: "Space",
      data: readFileSync(
        resolveFont(
          "@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff"
        )
      ),
      weight: 700,
    },
    {
      name: "Newsreader",
      data: readFileSync(
        resolveFont(
          "@fontsource/newsreader/files/newsreader-latin-600-normal.woff"
        )
      ),
      weight: 600,
    },
  ],
};

function svgBufferToPngBuffer(svg: string) {
  const resvg = new Resvg(svg);
  const pngData = resvg.render();
  return pngData.asPng();
}

export async function generateOgImageForPost(post: CollectionEntry<"blog">) {
  const svg = await satori(postOgImage(post), options);
  return svgBufferToPngBuffer(svg);
}

export async function generateOgImageForSite() {
  const svg = await satori(siteOgImage(), options);
  return svgBufferToPngBuffer(svg);
}
