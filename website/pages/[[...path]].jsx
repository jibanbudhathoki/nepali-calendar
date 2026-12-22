import { Header } from "../components/Controls";
import Metadata from "../components/layout/Metadata";
import Footer from "../components/layout/Footer";
import Home from "../features/home";
import Article from "../components/layout/Article";
import { content, routes } from "../lib/content";
import { root } from "../lib/routes";
import { useLocale } from "../lib/locale";

export function getStaticPaths() {
  return {
    paths: routes().flatMap(({ parts }) =>
      [parts, ["ne", ...parts]].map((path) => ({ params: { path } })),
    ),
    fallback: false,
  };
}
export function getStaticProps({ params }) {
  const path = params.path || [];
  const ne = path[0] === "ne";
  const parts = ne ? path.slice(1) : path;
  const { slug, v } = routes().find(
    (r) => r.parts.join("/") === parts.join("/"),
  );
  const lang = ne ? "ne" : "en";
  const alternate =
    root +
    (ne ? "" : "/ne") +
    "/" +
    (parts.length ? parts.join("/") + "/" : "");
  return {
    props: { slug, v, lang, alternate, blocks: content(slug, v, lang) },
  };
}
export default function Page(props) {
  const { slug, v } = props;
  const { t } = useLocale();
  return (
    <>
      <Metadata slug={slug} v={v} />
      <a href="#main" className="skip">
        {t("Skip to content", "मुख्य सामग्रीमा जानुहोस्")}
      </a>
      <Header {...props} />
      {slug === "home" ? <Home v={v} /> : <Article {...props} />}
      <Footer v={v} />
    </>
  );
}
