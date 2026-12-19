import type { CollectionEntry } from "astro:content";
import { articleAuthor } from "../articleAuthor";
import slugify from "../slugify";
import { prints } from "../edition";
import { searchTitles } from "../snippets";
import { journalCard } from "./site";

export default ({ data }: CollectionEntry<"blog">) => {
  const slug = slugify(data);
  return journalCard(
    searchTitles[slug] ?? data.title,
    articleAuthor(data.author),
    prints[slug]?.art
  );
};
