import { SITE } from "@config";

export function articleAuthor(value?: string | string[]) {
  const names = Array.isArray(value) ? value : [value];
  const clean = names.filter(Boolean).map(name => {
    const label = name!.replace(/^\[\[|\]\]$/g, "").trim();
    return label === "Stephane Busso" ? SITE.author : label;
  });
  return clean.join(", ") || SITE.author;
}
