import Head from "next/head";
import { Header } from "../components/Controls";
import Footer from "../components/layout/Footer";
import Landscape from "../features/home/Contours";
import { latest, pathFor } from "../lib/routes";

export default function NotFound() {
  return (
    <>
      <Head>
        <title>Page not found | Nepali Calendar</title>
        <meta name="robots" content="noindex" />
      </Head>
      <Header slug="home" v={latest} />
      <main id="main" className="wrap docs">
        <div className="article-title">
          <Landscape compact />
          <span className="micro">Error 404</span>
          <h1>Page not found</h1>
        </div>
        <div className="actions mt-6">
          <a className="primary" href={pathFor("home")}>
            Go home
          </a>
          <a href={pathFor("guides")}>Browse guides</a>
        </div>
      </main>
      <Footer v={latest} />
    </>
  );
}
