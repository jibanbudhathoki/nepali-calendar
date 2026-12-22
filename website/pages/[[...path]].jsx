import { Header } from "../components/Controls";
import Metadata from "../components/layout/Metadata";
import Footer from "../components/layout/Footer";
import Home from "../features/home";
import Article from "../components/layout/Article";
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

export default function Page(props) {
  const { slug, v } = props;
  return (
    <>
      <Metadata slug={slug} v={v} />
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Header {...props} />
      {slug === "home" ? <Home v={v} /> : <Article {...props} />}
      <Footer v={v} />
    </>
  );
}
