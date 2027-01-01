import { useLocale } from "../../lib/locale";
import Landscape from "../../features/home/Contours";
import { Fragment } from "react";
import { Side, Copy } from "../Controls";
import { groups, latest, repo, supports } from "../../lib/routes";
import Converter from "../../features/core/Converter";
import Guides from "../../features/guides";
import Versions from "../../features/versions";
import Playground from "../../features/playground";
import AboutLinks, { Creator } from "../../features/about";
export default function Article({ slug, v, blocks }) {
  const { t, pathFor, names, descriptions, group } = useLocale();
  const active = Object.keys(groups).find((g) => groups[g].includes(slug));
  const order = Object.values(groups)
    .flat()
    .filter((s) => supports(s, v));
  const at = order.indexOf(slug);
  const headings = blocks.filter((b) => b.kind === "heading");
  const downloads = {
    dotnet: `JibanBudhathoki.NepaliCalendar.${v}.nupkg`,
    android: "calendar-release.aar",
  };
  return (
    <main
      id="main"
      className="wrap docs min-[841px]:grid min-[841px]:grid-cols-[185px_minmax(0,1fr)] min-[1061px]:grid-cols-[200px_minmax(0,1fr)_180px] gap-[5%]"
    >
      <aside className="left">
        <Side slug={slug} v={v} />
      </aside>
      <article className="min-w-0 [overflow-wrap:anywhere]">
        <div className="article-title">
          <Landscape compact />
          <div className="micro">
            {group(active)} <span>/</span> v{v}
          </div>
          <h1>{names[slug]}</h1>
        </div>
        <p className="lead">{descriptions[slug]}</p>
        {slug === "core" && <Converter />}
        {v === "2.0.2" && (
          <p className="archive">
            {t(
              "Preview · Install from the development branch. The npm release is still v2.0.1.",
              "परीक्षण संस्करण · विकास शाखाबाट स्थापना गर्नुहोस्। npm मा हाल v2.0.1 उपलब्ध छ।",
            )}{" "}
            <a href={pathFor("pickers", v)}>
              {t("AD and BS pickers", "ई.सं. र वि.सं. छनोट")}
            </a>
          </p>
        )}
        {v !== "2.0.2" && v !== latest && (
          <p className="archive">
            {t(
              "You’re viewing v" + v + ".",
              "तपाईं v" + v + " हेर्दै हुनुहुन्छ।",
            )}{" "}
            <a href={pathFor(slug, latest)}>
              {t("Open the latest guide →", "पछिल्लो निर्देशिका हेर्नुहोस् →")}
            </a>
          </p>
        )}
        {slug === "guides" && <Guides v={v} />}
        {slug === "playground" && <Playground v={v} />}
        {slug === "versions" && <Versions v={v} />}
        {v !== "2.0.2" && downloads[slug] && (
          <a
            className="download"
            href={repo + "/releases/download/v" + v + "/" + downloads[slug]}
          >
            {t("Download", "डाउनलोड")} {downloads[slug]} ↓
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
              <pre lang="en" tabIndex="0">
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
        {slug === "about" && <AboutLinks v={v} />}
        <div className="pager">
          {[at - 1, at + 1].map((i) =>
            order[i] ? (
              <a key={i} href={pathFor(order[i], v)}>
                <small>
                  {i < at
                    ? t("← Previous", "← अघिल्लो")
                    : t("Next →", "अर्को →")}
                </small>
                {names[order[i]]}
              </a>
            ) : (
              <span key={i} />
            ),
          )}
        </div>
      </article>
      <aside className="toc max-[1061px]:hidden">
        {headings.length > 0 && (
          <>
            <strong>{t("On this page", "यस पृष्ठमा")}</strong>
            {headings.map((b) => (
              <a key={b.id} href={"#" + b.id}>
                {b.text}
              </a>
            ))}
          </>
        )}
        <a
          className="source"
          href={repo + "/tree/v" + v + (v === "2.0.2" ? "-development" : "")}
        >
          {t("Source on GitHub ↗", "GitHub मा स्रोत कोड ↗")}
        </a>
      </aside>
    </main>
  );
}
