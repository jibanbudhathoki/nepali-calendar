import fs from "node:fs";
import path from "node:path";
const site = "https://jibanbudhathoki.github.io/nepali-calendar/";
const urls = new Set();
for (const file of fs
  .readdirSync("out", { recursive: true })
  .filter((file) => file.endsWith("index.html") && file !== "404/index.html")) {
  const html = fs.readFileSync(path.join("out", file), "utf8");
  const url = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
  if (!url?.startsWith(site)) throw Error("Missing canonical in " + file);
  urls.add(url);
  for (const [, link] of html.matchAll(
    /(?:href|src)="\/nepali-calendar\/([^"?#]*)/g,
  )) {
    if (
      !fs.existsSync(
        "out/" +
          decodeURIComponent(link) +
          (link.endsWith("/") ? "index.html" : ""),
      )
    )
      throw Error(file + " links to missing " + link);
  }
}
fs.writeFileSync(
  "out/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    [...urls]
      .sort()
      .map((url) => "<url><loc>" + url + "</loc></url>")
      .join("\n") +
    "\n</urlset>",
);
fs.writeFileSync("out/.nojekyll", "");
fs.copyFileSync("node_modules/geist/LICENSE.TXT", "out/Geist-LICENSE.txt");
console.log(
  "Checked internal links and wrote " + urls.size + " canonical URLs",
);
