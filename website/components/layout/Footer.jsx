import { useLocale } from "../../lib/locale";
import { repo } from "../../lib/routes";
export default function Footer({ v }) {
  const { pathFor, t } = useLocale();
  return (
    <footer className="mt-auto border-0 border-t border-solid border-rule">
      <div className="wrap flex flex-wrap items-center text-[13px] text-subtle">
        <span className="copyright">
          {t("© 2026 Jiban Budhathoki", "© २०२६ जीवन बुढाथोकी")}
        </span>
        <a href={pathFor("about", v)}>{t("About Us", "हाम्रो बारेमा")}</a>
        <a href={repo + "/blob/master/LICENSE"}>
          {t("MIT License", "MIT अनुमतिपत्र")}
        </a>
        <a href={repo}>GitHub ↗</a>
        <a
          href={
            "https://www.npmjs.com/package/np-calendar/v/" +
            (v === "2.0.2" ? "2.0.1" : v)
          }
        >
          npm ↗
        </a>
        <a
          href={
            repo +
            (v === "2.0.2" ? "/tree/v2.0.2-development" : "/releases/tag/v" + v)
          }
        >
          v{v} ↗
        </a>
      </div>
    </footer>
  );
}
