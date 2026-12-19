import { expect, test } from "bun:test";
import { findArticles, indexArticles } from "../src/utils/findArticles";
import { cover } from "../src/utils/journal";

const story = {
  title: "A List Is a Snapshot",
  label: [cover.title, cover.emphasis].join(" "),
  summary: "GH Archive started missing stars.",
  description: "An investigation by Stéphane",
  tags: ["Open source"],
  headings: [{ text: "What curation surfaced", slug: "what-curation-surfaced" }],
};
const index = indexArticles([
  {
    ...story,
    title: "Introduction to Dagster",
    label: "",
    summary: "Getting started with a data pipeline",
    description: "",
    tags: ["Data pipelines"],
    headings: [],
  },
  story,
]);
const search = query => findArticles(index, query);

test("both headlines and partial queries find the cover without fuzzy matches", () => {
  for (const q of [
    story.title,
    story.label,
    "When GitHub's star signal went dark",
    "star signal",
    "GitHub star sig",
  ]) {
    expect(search(q).map(hit => hit.item)).toEqual([story]);
  }
});

test("topics, summaries and descriptions are searchable together", () => {
  expect(search("open source archive Stephane")[0].item).toBe(story);
  expect(search("star pipeline")).toHaveLength(0);
  expect(search("  ... ")).toHaveLength(0);
});

test("a section match carries its original anchor", () => {
  expect(search("what curation surfaced")[0].section).toEqual(story.headings[0]);
  expect(search(story.label)[0].section).toBeUndefined();
});
