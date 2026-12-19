import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import react from "@astrojs/react";
import remarkToc from "remark-toc";
import remarkCollapse from "remark-collapse";
import sitemap from "@astrojs/sitemap";
import { SITE } from "./src/config";

import { readFileSync } from "node:fs";

// Use the same indexing decision as each rendered page, including topic counts.
let output: URL;
const revisions = new Map<string, string>();

// https://astro.build/config
export default defineConfig({
  site: SITE.website,
  trailingSlash: "always",
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    react(),
    {
      name: "capture-output-directory",
      hooks: {
        "astro:build:done": ({ dir }) => {
          output = dir;
        },
      },
    },
    sitemap({
      filter: url => {
        const file = new URL(
          new URL(url).pathname.slice(1) + "index.html",
          output
        );
        const html = readFileSync(file, "utf8");
        const date = html.match(
          /<meta property="article:modified_time" content="(\d{4}-\d{2}-\d{2})/
        );
        if (date) revisions.set(url, date[1]);
        return !html.includes('<meta name="robots" content="noindex');
      },
      serialize: item => {
        const lastmod = revisions.get(item.url);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
  markdown: {
    remarkPlugins: [
      remarkToc,
      [
        remarkCollapse,
        {
          test: "Table of contents",
        },
      ],
    ],
    shikiConfig: {
      theme: "github-dark-default",
      wrap: true,
    },
  },
  vite: {
    optimizeDeps: {
      exclude: ["@resvg/resvg-js"],
    },
  },
  scopedStyleStrategy: "where",
});
