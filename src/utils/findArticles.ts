import type { Entry } from "./journal";

export type SearchItem = Entry & {
  tags: string[];
  description: string;
  headings: { text: string; slug: string }[];
};

export function normalize(value: string) {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/\p{M}/gu, "")
    .replace(/[’']s\b/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

export function indexArticles(items: SearchItem[]) {
  return items.map(item => ({
    item,
    titles: [item.title, item.label].filter(Boolean).map(normalize),
    tags: item.tags.map(normalize),
    headings: item.headings.map(h => normalize(h.text)),
    body: normalize([item.summary, item.description].join(" ")),
  }));
}

export function findArticles(
  index: ReturnType<typeof indexArticles>,
  query: string
) {
  const phrase = normalize(query);
  if (!phrase) return [];
  const terms = [...new Set(phrase.split(" "))];
  const contains = (s: string, t: string) =>
    (" " + s + " ").includes(" " + t + " ");
  return index
    .flatMap(({ item, titles, tags, headings, body }) => {
      const fields = [...titles, ...tags, ...headings, body];
      // Require every term. Only the final word may be an unfinished prefix.
      const matches = (s: string, t: string) =>
        contains(s, t) ||
        (t === terms[terms.length - 1] &&
          t.length >= 3 &&
          (" " + s).includes(" " + t));
      if (!terms.every(t => fields.some(s => matches(s, t)))) return [];
      const titleMatch = titles.some(s => contains(s, phrase));
      const section = headings.findIndex(s => contains(s, phrase));
      const score =
        (titles.includes(phrase)
          ? 200
          : titleMatch
            ? 100
            : tags.includes(phrase)
              ? 80
              : section >= 0
                ? 60
                : contains(body, phrase)
                  ? 30
                  : 0) +
        terms.reduce(
          (n, t) =>
            n +
            (titles.some(s => matches(s, t))
              ? 10
              : tags.some(s => matches(s, t))
                ? 6
                : headings.some(s => matches(s, t))
                  ? 3
                  : 1),
          0
        );
      return [
        {
          item,
          score,
          section:
            !titleMatch && section >= 0 && phrase.length > 4
              ? item.headings[section]
              : undefined,
        },
      ];
    })
    .sort((a, b) => b.score - a.score);
}
