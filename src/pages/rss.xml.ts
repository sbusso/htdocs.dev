import { articleAuthor } from "@utils/articleAuthor";
import { snippets } from "@utils/snippets";
import rss from "@astrojs/rss";
import { SITE } from "@config";
import getSortedPosts from "@utils/getSortedPosts";
import slugify from "@utils/slugify";
import { getCollection } from "astro:content";

export async function GET() {
  const posts = await getCollection("blog");
  const sortedPosts = getSortedPosts(posts).filter(
    ({ data }) => !data.source || articleAuthor(data.author) === SITE.author
  );
  return rss({
    title: SITE.title,
    description: SITE.desc,
    site: SITE.website,
    items: sortedPosts.map(({ data }) => ({
      link: `posts/${slugify(data)}/`,
      title: data.title,
      description: snippets[slugify(data)] ?? data.description,
      pubDate: new Date(data.created),
    })),
  });
}
