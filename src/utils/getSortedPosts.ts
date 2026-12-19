import type { CollectionEntry } from "astro:content";
import slugify from "@utils/slugify";
import { SITE } from "@config";

type Post = CollectionEntry<"blog">;

const timestamp = ({ data }: Post) =>
  new Date(data.updated || data.created).getTime();

const getSortedPosts = (posts: Post[]) => {
  // Two source files can share a public URL. Keep the latest version,
  // preferring the featured copy when their timestamps match.
  const bySlug = new Map<string, Post>();
  for (const post of posts) {
    if (post.data.draft) continue;
    const slug = slugify(post.data);
    // A republished title can have a separate slug but point to a local original.
    const canonical = post.data.canonicalURL;
    if (
      canonical?.startsWith(SITE.website + "posts/") &&
      canonical !== SITE.website + "posts/" + slug + "/"
    )
      continue;
    const previous = bySlug.get(slug);
    if (
      !previous ||
      timestamp(post) > timestamp(previous) ||
      (timestamp(post) === timestamp(previous) && post.data.featured)
    ) {
      bySlug.set(slug, post);
    }
  }
  return [...bySlug.values()].sort((a, b) => timestamp(b) - timestamp(a));
};

export default getSortedPosts;
