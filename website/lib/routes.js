export const root = "/nepali-calendar";
export const site = "https://jibanbudhathoki.github.io" + root;
export const repo = "https://github.com/jibanbudhathoki/nepali-calendar";
export const preview = "2.0.2";
export const versions = [preview, "2.0.1", "2.0.0", "1.0.0"];
export const latest = "2.0.1";
export const groups = {
  "Get started": ["guides", "installation", "core"],
  Platforms: [
    "mobile",
    "expo",
    "react",
    "nextjs",
    "flutter",
    "android",
    "ios",
    "dotnet",
  ],
  "Using the calendar": ["pickers", "custom-ui", "events", "playground"],
  Project: ["versions", "about"],
};
export const names = {
  home: "Home",
  guides: "Guides",
  installation: "Installation",
  core: "Date conversion",
  mobile: "React Native",
  expo: "Expo",
  react: "React",
  nextjs: "Next.js",
  flutter: "Flutter",
  android: "Android · Kotlin",
  ios: "iOS · SwiftUI",
  dotnet: ".NET · Blazor",
  pickers: "Date pickers",
  "custom-ui": "Custom UI",
  events: "Events & holidays",
  playground: "Playground",
  versions: "Versions",
  about: "About Us",
};
export const legacy = [
  "home",
  "guides",
  "installation",
  "mobile",
  "expo",
  "core",
  "pickers",
  "custom-ui",
  "versions",
  "about",
];
export const supports = (slug, v) => v !== "1.0.0" || legacy.includes(slug);
export const pathFor = (slug, v = latest) =>
  root + "/v" + v + "/" + (slug === "home" ? "" : slug + "/");
