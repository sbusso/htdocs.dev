import { SITE } from "@config";
import { readFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";

const cache = new Map<string, string>();
function print(name: string) {
  let src = cache.get(name);
  if (!src) {
    const svg = readFileSync(`public/prints/${name}.svg`);
    const png = new Resvg(svg, { fitTo: { mode: "width", value: 960 } })
      .render()
      .asPng();
    src = "data:image/png;base64," + png.toString("base64");
    cache.set(name, src);
  }
  return src;
}

export function journalCard(title: string, author: string, art?: string) {
  const size = art
    ? title.length > 54
      ? 56
      : 67
    : title.length > 64
      ? 65
      : 78;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        background: "#faf9f6",
        color: "#17171b",
        padding: "50px 66px",
        fontFamily: "Space",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          borderBottom: "3px solid #16171a",
          paddingBottom: 24,
          fontSize: 58,
          letterSpacing: "-3px",
        }}
      >
        <svg width="68" height="58" viewBox="0 0 42 36" fill="#ff6036">
          <path d="M0 34 12 2h8L8 34Zm11 0L23 2h8L19 34Zm11 0L34 2h8L30 34Z" />
        </svg>
        <span style={{ marginLeft: 16 }}>htdocs</span>
        <span style={{ color: "#214bea" }}>.</span>
        <span>dev</span>
      </div>
      <div
        style={{
          display: "flex",
          flex: 1,
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            width: art ? 563 : 1040,
            fontFamily: "Newsreader",
            fontSize: size,
            lineHeight: 1.04,
            letterSpacing: "-1.6px",
          }}
        >
          {title}
        </div>
        {art && (
          <img
            src={print(art)}
            width={465}
            height={art === "signal" ? 247 : 271}
            alt=""
          />
        )}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          borderTop: "1px solid #9a9a9c",
          paddingTop: 20,
          fontSize: 29,
        }}
      >
        <div
          style={{
            width: 14,
            height: 14,
            background: "#ff6036",
            borderRadius: 7,
            marginRight: 16,
          }}
        />
        {author}
      </div>
    </div>
  );
}

export default () =>
  journalCard(
    "AI agents, infrastructure and software engineering",
    SITE.author,
    "signal"
  );
