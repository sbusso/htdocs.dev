import type { Entry } from "@utils/journal";
import "@styles/article-list.css";

export default function ArticleRow({
  entry,
  section,
}: {
  entry: Entry;
  section?: { text: string; slug: string };
}) {
  const path = `/posts/${entry.slug}/`;
  return (
    <article className="journal-row">
      <time dateTime={entry.date}>{entry.when}</time>
      <div>
        <h2>
          <a href={path}>{entry.title}</a>
        </h2>
        {entry.label && <p className="cover-label">{entry.label}</p>}
        {entry.summary && <p>{entry.summary}</p>}
        {section && (
          <a className="section-result" href={path + "#" + section.slug}>
            Jump to “{section.text}” ↓
          </a>
        )}
      </div>
      {entry.art && (
        <img
          src={`/prints/${entry.art}.svg`}
          alt=""
          loading="lazy"
          width={entry.art === "signal" ? 960 : 560}
          height={entry.art === "signal" ? 510 : 326}
        />
      )}
    </article>
  );
}
