import Head from "next/head";
import { root, site, pathFor, repo, names, latest } from "../../lib/routes";
import { descriptions } from "../../lib/descriptions";
import { creator } from "../../features/about/Creator";
export default function Metadata({ slug, v }) {
  const home = slug === "home";
  const title =
    (home
      ? "Nepali Calendar · Bikram Sambat date pickers"
      : names[slug] + " | Nepali Calendar") +
    " v" +
    v;
  const description =
    (home
      ? v === latest
        ? "Offline Nepali calendar for React, Next.js, React Native, Expo, Flutter, Android, SwiftUI and .NET."
        : "Bikram Sambat library for React Native, Expo and JavaScript."
      : descriptions[slug]) +
    " np-calendar " +
    v +
    ".";
  const url =
    home && v === latest
      ? site + "/"
      : "https://jibanbudhathoki.github.io" + pathFor(slug, v);
  const schema = {
    "@context": "https://schema.org",
    "@type": home
      ? "SoftwareSourceCode"
      : slug === "about"
        ? "AboutPage"
        : "TechArticle",
    name: title,
    url,
    description,
    version: v,
    ...(home && { creator }),
    ...(slug === "about" && {
      mainEntity: {
        "@type": "SoftwareSourceCode",
        name: "Nepali Calendar",
        codeRepository: repo,
        license: repo + "/blob/master/LICENSE",
        creator,
      },
    }),
    ...(home
      ? { codeRepository: repo, license: repo + "/blob/master/LICENSE" }
      : { headline: title }),
  };
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={home ? "website" : "article"} />
      <meta property="og:url" content={url} />
      <meta name="twitter:card" content="summary" />
      <link rel="icon" href={root + "/icon.svg"} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </Head>
  );
}
