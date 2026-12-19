import { useEffect, useMemo, useState } from "react";
import ArticleRow from "./Card";
import {
  findArticles,
  indexArticles,
  type SearchItem,
} from "@utils/findArticles";

export default function SearchBar({
  searchList,
}: {
  searchList: SearchItem[];
}) {
  const [query, setQuery] = useState("");
  const index = useMemo(() => indexArticles(searchList), [searchList]);
  const results = useMemo(() => findArticles(index, query), [index, query]);
  useEffect(() => {
    const sync = () =>
      setQuery(new URLSearchParams(location.search).get("q") || "");
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  function change(value: string) {
    setQuery(value);
    const url = new URL(location.href);
    if (value) url.searchParams.set("q", value);
    else url.searchParams.delete("q");
    history.replaceState(history.state, "", url);
  }
  return (
    <>
      <input
        type="search"
        name="q"
        className="journal-search"
        value={query}
        aria-label="Search articles, topics and sections"
        placeholder="Search articles, topics and sections"
        onChange={event => change(event.currentTarget.value)}
      />
      <p role="status" className="result-count">
        {query.trim()
          ? results.length
            ? `${results.length} ${results.length === 1 ? "article" : "articles"} found`
            : "No articles found. Try fewer words or browse the topics."
          : "Try a subject or an article title."}
      </p>
      {query.trim() && results.length ? (
        results.map(({ item, section }) => (
          <ArticleRow key={item.slug} entry={item} section={section} />
        ))
      ) : (
        <div className="suggestions">
          {[
            "Star signal",
            "Claude Code",
            "AI agents",
            "Docker",
            "Data pipelines",
          ].map(s => (
            <button type="button" key={s} onClick={() => change(s)}>
              {s}
            </button>
          ))}
          <a href="/tags/">All topics →</a>
        </div>
      )}
    </>
  );
}
