import fs from "node:fs";
import Prism from "prismjs";
import loadLanguages from "prismjs/components/index.js";
import { latest, names, versions, supports, root, pathFor } from "./routes";
loadLanguages([
  "bash",
  "typescript",
  "tsx",
  "kotlin",
  "swift",
  "csharp",
  "dart",
  "yaml",
]);
const read = (file) => fs.readFileSync(file, "utf8");
function parse(raw) {
  const blocks = [];
  for (const [i, s] of raw.trim().split("```").entries()) {
    if (i % 2) {
      const [lang, ...lines] = s.trim().split("\n");
      const text = lines.join("\n").trimEnd();
      const grammar =
        Prism.languages[{ sh: "bash", razor: "csharp" }[lang] || lang];
      if (!grammar) throw Error("No highlighting for " + lang);
      blocks.push({
        kind: "code",
        lang,
        text,
        html: Prism.highlight(text, grammar, lang),
      });
    } else {
      for (let part of s
        .trim()
        .split(/\n\s*\n/)
        .filter(Boolean)) {
        const heading = part.startsWith("## ");
        const text = part.replace(/^## /, "").replaceAll("\n", " ");
        blocks.push(
          heading
            ? {
                kind: "heading",
                text,
                id: text.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
              }
            : { kind: "paragraph", text },
        );
      }
    }
  }
  return blocks;
}
import translations from "./guides.ne.json";
export function content(slug, v, lang) {
  const blocks = englishContent(slug, v);
  if (lang !== "ne") return blocks;
  return blocks.map((block) => {
    if (block.kind === "code") return block;
    const key = block.text.replace(/2\.0\.[012]/g, "VERSION");
    const text = translations[key];
    if (!text) throw Error("Missing Nepali translation for " + key);
    return { ...block, text: text.replaceAll("VERSION", v) };
  });
}
function englishContent(slug, v) {
  if (["home", "guides", "playground", "versions"].includes(slug)) return [];
  if (["ios", "android", "dotnet", "flutter"].includes(slug)) {
    const source = read("../" + slug + "/README.md")
      .split("\n")
      .slice(1)
      .join("\n");
    const headings = {
      android: "## Add the library",
      ios: "## Add the Swift package",
      dotnet: "## Install the package",
      flutter: "## Requirements",
    };
    return parse(
      (v === "2.0.2" ? read("features/preview/" + slug + ".md") + "\n" : "") +
        headings[slug] +
        "\n\n" +
        source
          .replaceAll("2.0.2", v)
          .replaceAll("2100-12-31", v !== "2.0.0" ? "2100-12-31" : "2090-12-30")
          .replace(
            "In an Activity,",
            "## Display the calendar\n\nIn an Activity,",
          )
          .replace(
            "Use an interactive server",
            "## Add a Blazor component\n\nUse an interactive server",
          )
          .replace("```swift", "## Show a range picker\n\n```swift"),
      v,
    );
  }
  const historic = "features/" + slug + (v === "1.0.0" ? "/v1.md" : "/v2.md");
  const source = read(
    ["1.0.0", "2.0.0"].includes(v) && fs.existsSync(historic)
      ? historic
      : "features/" + slug + "/content.md",
  );
  let raw = source.replaceAll("VERSION", v);
  if (v === "2.0.1" && slug === "installation")
    raw = raw.replace("npm i np-calendar\n", "npm i np-calendar@2.0.1\n");
  if (v === "2.0.2") {
    if (slug === "installation")
      raw =
        read("features/preview/installation.md") +
        "\n" +
        raw.slice(
          raw.indexOf("## Check the installation"),
          raw.indexOf("## Upgrade"),
        );
    if (slug === "pickers")
      raw = read("features/preview/pickers.md") + "\n" + raw;
    raw = raw.replaceAll(
      "npm i np-calendar@2.0.2",
      "npm i github:jibanbudhathoki/nepali-calendar#v2.0.2",
    );
  }
  return parse(raw);
}
export function routes() {
  return Object.keys(names).flatMap((slug) => [
    { slug, v: latest, parts: slug === "home" ? [] : [slug] },
    ...versions
      .filter((v) => supports(slug, v))
      .map((v) => ({
        slug,
        v,
        parts: pathFor(slug, v).slice(root.length).split("/").filter(Boolean),
      })),
  ]);
}
