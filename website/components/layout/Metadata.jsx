import { useLocale } from "../../lib/locale";
import Head from "next/head";
import { site, pathFor, repo, latest, root } from "../../lib/routes";
import { localized } from "../../lib/locale";
import { creator } from "../../features/about/Creator";
export default function Metadata({ slug, v }) {
  const { names, descriptions, t, lang, ne } = useLocale();
  const home = slug === "home";
  const title =
    (home
      ? t(
          "Nepali Calendar · Bikram Sambat date pickers",
          "नेपाली पात्रो · विक्रम संवत् मिति छनोट",
        )
      : names[slug] + t(" | Nepali Calendar", " | नेपाली पात्रो")) +
    " v" +
    v;
  const description =
    (home
      ? v !== "1.0.0"
        ? t(
            "Offline Nepali calendar for React, Next.js, React Native, Expo, Flutter, Android, SwiftUI and .NET.",
            "React, Next.js, React Native, Expo, Flutter, Android, SwiftUI र .NET का लागि अफलाइन नेपाली पात्रो।",
          )
        : t(
            "Bikram Sambat library for React Native, Expo and JavaScript.",
            "React Native, Expo र JavaScript का लागि विक्रम संवत् लाइब्रेरी।",
          )
      : descriptions[slug]) +
    " np-calendar " +
    v +
    ".";
  const canonical = (language) =>
    site +
    localized(
      home && v === latest ? root + "/" : pathFor(slug, v),
      language,
    ).slice(root.length);
  const url = canonical(lang);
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
    inLanguage: lang,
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
      <link rel="alternate" hrefLang="en" href={canonical("en")} />
      <link rel="alternate" hrefLang="ne" href={canonical("ne")} />
      <link rel="alternate" hrefLang="x-default" href={canonical("en")} />
      <meta property="og:locale" content={ne ? "ne_NP" : "en_US"} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={home ? "website" : "article"} />
      <meta property="og:url" content={url} />
      <meta name="twitter:card" content="summary" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </Head>
  );
}
