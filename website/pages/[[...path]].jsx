import { Today, useNepalToday } from "../components/Today";
import { formatBS, iso, bsToAd } from "np-calendar/core";
import Converter from "../components/Converter";
import { Fragment } from "react";
import Creator, { creator } from "../components/Creator";
import Head from "next/head";
import { Header, Icon, Copy, Side } from "../components/Controls";
import Demo from "../components/Demo";
import {
  repo,
  site,
  root,
  names,
  groups,
  versions,
  latest,
  supports,
  pathFor,
} from "../lib/routes";
import { content, routes } from "../lib/content";
export function getStaticPaths() {
  return {
    paths: routes().map(({ parts }) => ({ params: { path: parts } })),
    fallback: false,
  };
}
export function getStaticProps({ params }) {
  const route = routes().find(
    (r) => r.parts.join("/") === (params.path || []).join("/"),
  );
  const { slug, v } = route;
  return { props: { slug, v, blocks: content(slug, v) } };
}
const descriptions = {
  about:
    "Meet Jiban Budhathoki, the creator of Nepali Calendar, and learn how this open-source project brings Bikram Sambat dates to everyday apps.",
  guides:
    "Start with installation, then choose a platform or learn how to build your own date picker.",
  installation:
    "Install the library, choose an entry point and verify your first date conversion.",
  core: "Convert between Bikram Sambat and Gregorian dates offline in JavaScript or TypeScript.",
  mobile:
    "Render a Nepali calendar on Android and iOS with a single React Native component.",
  expo: "Add an offline Nepali date picker to an Expo app.",
  react:
    "Build a controlled Nepali calendar with accessible keyboard navigation.",
  nextjs:
    "Render the initial month on the server and handle selections in a client component.",
  android: "Add a native calendar view and date picker to a Kotlin app.",
  ios: "Use Swift Package Manager to add a calendar and sheet picker to SwiftUI.",
  dotnet: "Add Nepali dates and a range picker to a .NET 8 Blazor app.",
  flutter: "Build a Material date picker with a shared Dart controller.",
  pickers: "Choose a single date or a range of dates for a form.",
  "custom-ui": "Keep the calendar rules and design your own controls.",
  events:
    "Mark appointments, show supported holidays and block unavailable dates.",
  playground:
    "Switch picker modes, choose dates and compare their Gregorian equivalents.",
  versions:
    "Choose documentation that matches the version installed in your project.",
};
function Home({ v }) {
  const old = v !== latest;
  const date = useNepalToday();
  const command = "npm i np-calendar" + (old ? "@" + v : "");
  return (
    <main id="main" className="wrap">
      <section className="hero">
        <div>
          <a className="micro release" href={pathFor("versions", v)}>
            <i />v{v} · {old ? "Previous" : "Latest"} release{" "}
            <Icon name="up" size={14} />
          </a>
          <h1>
            Nepali
            <br />
            Calendar<span>.</span>
          </h1>
          <Today date={date} />
          <p>
            {old
              ? "Offline Bikram Sambat conversion and date pickers for React Native, Expo and JavaScript."
              : "Bikram Sambat date pickers and offline conversion for web, mobile and native apps."}
          </p>
          <div className="command">
            <span>$</span>
            <code>{command}</code>
            <Copy text={command} />
          </div>
          <div className="actions">
            <a className="primary" href={pathFor("installation", v)}>
              Get started <Icon name="arrow" />
            </a>
            <a href={pathFor(old ? "guides" : "playground", v)}>
              {old ? "Browse guides" : "Open playground"}{" "}
              <Icon name="up" size={16} />
            </a>
          </div>
        </div>
        <div className="visual">
          {old ? (
            <div className="frame legacy">
              <span className="micro">BS → AD</span>
              <h2 lang="ne">{date && formatBS(date, "ne")}</h2>
              <p>{date && iso(bsToAd(date))}</p>
              <a href={pathFor("core", v)}>Conversion guide →</a>
            </div>
          ) : (
            <Demo initial={date} />
          )}
        </div>
      </section>
      <section className="platforms">
        <h2>Platform support</h2>
        <div>
          {["core", ...groups.Platforms]
            .filter((s) => supports(s, v))
            .map((s) => (
              <a key={s} href={pathFor(s, v)}>
                {s === "core" ? "JavaScript" : names[s]}{" "}
                <Icon name="up" size={14} />
              </a>
            ))}
        </div>
      </section>
      <section className="features">
        {[
          ["book", "guides", "Browse guides"],
          ["terminal", "core", "Convert dates"],
          ["layers", "custom-ui", "Build custom controls"],
        ].map(([icon, s, title]) => (
          <a key={s} href={pathFor(s, v)}>
            <Icon name={icon} size={24} />
            <h3>
              {title} <Icon name="arrow" />
            </h3>
            <p>{descriptions[s]}</p>
          </a>
        ))}
      </section>
    </main>
  );
}
function Article({ slug, v, blocks }) {
  const active = Object.keys(groups).find((g) => groups[g].includes(slug));
  const order = Object.values(groups)
    .flat()
    .filter((s) => supports(s, v));
  const at = order.indexOf(slug);
  const headings = blocks.filter((b) => b.kind === "heading");
  const downloads = {
    dotnet: "JibanBudhathoki.NepaliCalendar.2.0.0.nupkg",
    android: "calendar-release.aar",
  };
  return (
    <main id="main" className="wrap docs">
      <aside className="left">
        <Side slug={slug} v={v} />
      </aside>
      <article>
        <div className="micro">
          {active} <span>/</span> v{v}
        </div>
        <h1>{names[slug]}</h1>
        <p className="lead">{descriptions[slug]}</p>
        {slug === "core" && <Converter />}
        {v !== latest && (
          <p className="archive">
            You’re viewing v{v}.{" "}
            <a href={pathFor(slug, latest)}>Open the latest guide →</a>
          </p>
        )}
        {slug === "guides" &&
          Object.entries(groups).map(([title, items]) => (
            <section className="listing" key={title}>
              <h2>{title}</h2>
              {items
                .filter((s) => s !== slug && supports(s, v))
                .map((s) => (
                  <a key={s} href={pathFor(s, v)}>
                    <div>
                      <strong>{names[s]}</strong>
                      <p>{descriptions[s]}</p>
                    </div>
                    <Icon name="arrow" />
                  </a>
                ))}
            </section>
          ))}
        {slug === "playground" && (
          <>
            <Demo full />
            <p>
              Click the month heading to jump to a year and month. Use the arrow
              keys to navigate dates.
            </p>
            <a href={pathFor("pickers", v)}>View picker examples →</a>
          </>
        )}
        {slug === "versions" &&
          versions.map((ver) => (
            <section key={ver} className="listing">
              <h2>
                v{ver} · {ver === latest ? "Latest" : "Previous"}
              </h2>
              <p>
                {ver === latest
                  ? "Web, mobile and native platform packages, multiple selection, events and customizable controls."
                  : "Original React Native, Expo and JavaScript APIs with single and range pickers."}
              </p>
              <a href={pathFor("guides", ver)}>
                Read v{ver} guides <Icon name="arrow" />
              </a>
              <a href={repo + "/releases/tag/v" + ver}>
                GitHub release <Icon name="up" />
              </a>
            </section>
          ))}
        {downloads[slug] && (
          <a
            className="download"
            href={repo + "/releases/download/v" + v + "/" + downloads[slug]}
          >
            Download {downloads[slug]} ↓
          </a>
        )}
        {blocks.map((b, i) =>
          b.kind === "heading" ? (
            <Fragment key={b.id}>
              <h2 id={b.id}>{b.text}</h2>
              {slug === "about" && i === 0 && <Creator />}
            </Fragment>
          ) : b.kind === "code" ? (
            <div className="code" key={i}>
              <div className="codebar">
                <span>{b.lang}</span>
                <Copy text={b.text} />
              </div>
              <pre tabIndex="0">
                <code dangerouslySetInnerHTML={{ __html: b.html }} />
              </pre>
            </div>
          ) : (
            <p key={i}>
              {b.text
                .split("`")
                .map((part, j) => (j % 2 ? <code key={j}>{part}</code> : part))}
            </p>
          ),
        )}
        {slug === "about" && (
          <section className="listing">
            <a href={repo + "/blob/master/LICENSE"}>
              MIT License <Icon name="up" />
            </a>
            <a href={repo + "/blob/master/NOTICE"}>
              Month data attribution <Icon name="up" />
            </a>
            <a href="https://www.nrb.org.np/contents/uploads/2026/03/Holiday-List-2083-English.pdf">
              Nepal Rastra Bank holiday list (PDF) <Icon name="up" />
            </a>
            <a href={repo + "/issues/new"}>
              Report an issue <Icon name="up" />
            </a>
            <a href={repo + "/blob/master/CONTRIBUTING.md"}>
              Contributing guide <Icon name="up" />
            </a>
            <a href={pathFor("guides", v)}>
              Explore v{v} guides <Icon name="arrow" />
            </a>
          </section>
        )}
        <div className="pager">
          {[at - 1, at + 1].map((i) =>
            order[i] ? (
              <a key={i} href={pathFor(order[i], v)}>
                <small>{i < at ? "← Previous" : "Next →"}</small>
                {names[order[i]]}
              </a>
            ) : (
              <span key={i} />
            ),
          )}
        </div>
      </article>
      <aside className="toc">
        {headings.length > 0 && (
          <>
            <strong>On this page</strong>
            {headings.map((b) => (
              <a key={b.id} href={"#" + b.id}>
                {b.text}
              </a>
            ))}
          </>
        )}
        <a className="source" href={repo + "/tree/v" + v}>
          Source on GitHub ↗
        </a>
      </aside>
    </main>
  );
}
export default function Page(props) {
  const { v, slug } = props;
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
    <>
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
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Header {...props} />
      {home ? <Home v={v} /> : <Article {...props} />}
      <footer>
        <div className="wrap">
          <span className="copyright">© 2026 Jiban Budhathoki</span>
          <a href={pathFor("about", v)}>About Us</a>
          <a href={repo + "/blob/master/LICENSE"}>MIT License</a>
          <a href={repo}>GitHub ↗</a>
          <a href={"https://www.npmjs.com/package/np-calendar/v/" + v}>
            npm ↗
          </a>
          <a href={repo + "/releases/tag/v" + v}>v{v} ↗</a>
        </div>
      </footer>
    </>
  );
}
