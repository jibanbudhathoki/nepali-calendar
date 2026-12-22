import { useLocale } from "../lib/locale";
import Head from "next/head";
import { Header } from "../components/Controls";
import Footer from "../components/layout/Footer";
import Landscape from "../features/home/Contours";
import { latest } from "../lib/routes";

export default function NotFound() {
  const { pathFor, t } = useLocale();
  return (
    <>
      <Head>
        <title>
          {t(
            "Page not found | Nepali Calendar",
            "पृष्ठ भेटिएन | नेपाली पात्रो",
          )}
        </title>
        <meta name="robots" content="noindex" />
      </Head>
      <Header slug="home" v={latest} />
      <main id="main" className="wrap docs">
        <div className="article-title">
          <Landscape compact />
          <span className="micro">{t("Error 404", "त्रुटि ४०४")}</span>
          <h1>{t("Page not found", "पृष्ठ भेटिएन")}</h1>
        </div>
        <div className="actions mt-6">
          <a className="primary" href={pathFor("home")}>
            {t("Go home", "गृहपृष्ठमा जानुहोस्")}
          </a>
          <a href={pathFor("guides")}>
            {t("Browse guides", "निर्देशिका हेर्नुहोस्")}
          </a>
        </div>
      </main>
      <Footer v={latest} />
    </>
  );
}
