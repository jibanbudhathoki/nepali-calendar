import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const read = (file) => readFileSync(file, "utf8");
const template = read("docs/installation/index.html");
const repo = "https://github.com/jibanbudhathoki/nepali-calendar";
const escape = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const pages = {
  flutter: [
    "Flutter and Dart",
    "Install a Flutter Nepali date picker directly from GitHub. Build a custom Bikram Sambat calendar, range picker or date selection sheet.",
  ],
  android: [
    "Android and Kotlin",
    "Add a native Nepali calendar view to Android with Kotlin. Select dates, display events and convert BS dates to Java LocalDate.",
  ],
  ios: [
    "iOS and SwiftUI",
    "Add a SwiftUI Nepali calendar or date picker to iOS with Swift Package Manager and convert between Bikram Sambat and Gregorian dates.",
  ],
  dotnet: [
    ".NET and Blazor",
    "Install the C# library and use a Bikram Sambat date picker in a Blazor Web App with a local NuGet package.",
  ],
};
for (const [key, [name, description]] of Object.entries(pages)) {
  const title = "Nepali Calendar for " + name;
  const head = template
    .split('<main class="guide">')[0]
    .replaceAll("Install Nepali Calendar", title)
    .replaceAll(
      "Install np-calendar from npm and check your first Bikram Sambat conversion.",
      description,
    )
    .replaceAll("nepali-calendar/installation/", "nepali-calendar/" + key + "/")
    .replace(' aria-current="page"', "")
    .replace(
      'href="../' + key + '/"',
      'href="../' + key + '/" aria-current="page"',
    );
  const sections = read(key + "/README.md").split(/^```[^\n]*\n/m);
  const body = sections
    .map((section, i) =>
      i % 2
        ? '<div class="snippet"><button class="copy">Copy</button><pre>' +
          escape(section.trimEnd()) +
          "</pre></div>"
        : section
            .trim()
            .split(/\n\n+/)
            .filter((s) => s && !s.startsWith("# "))
            .map((s) => {
              if (s.startsWith("## "))
                return "<h2>" + escape(s.slice(3)) + "</h2>";
              return (
                "<p>" +
                escape(s).replace(/`([^`]+)`/g, "<code>$1</code>") +
                "</p>"
              );
            })
            .join("\n"),
    )
    .join("\n");
  const footer = template
    .slice(template.indexOf("<footer>"))
    .replace("https://www.npmjs.com/package/np-calendar", repo + "/releases/tag/v3.0.0")
    .replace("npm 2.0.0", "Release 3.0.0");
  mkdirSync("docs/" + key, { recursive: true });
  writeFileSync(
    "docs/" + key + "/index.html",
    head +
      '<main class="guide"><a class="eyebrow" href="../">NEPALI CALENDAR / 3.0.0</a><h1>' +
      title +
      '</h1><div class="actions"><a class="button" href="' +
      repo +
      '/releases/tag/v3.0.0">GitHub release ↗</a><a href="' +
      repo +
      "/tree/v3.0.0/" +
      key +
      '">Source ↗</a></div>' +
      body +
      "</main>" +
      footer,
  );
}
