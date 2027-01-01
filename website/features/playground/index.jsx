import { DatePicker } from "np-calendar/react";
import { useLocale } from "../../lib/locale";
import Demo from "../../components/Demo";
export default function Playground({ v }) {
  const { t, pathFor, lang } = useLocale();
  return (
    <>
      {v === "2.0.2" && (
        <section className="dual-example">
          <h2>{t("Switch between AD and BS", "ई.सं. र वि.सं. बदल्नुहोस्")}</h2>
          <DatePicker
            language={lang}
            defaultCalendar="ad"
            presentation="sheet"
            placeholder={t("Choose a date", "मिति छान्नुहोस्")}
          />
        </section>
      )}
      <Demo full dual={v === "2.0.2"} />
      <p>
        {t(
          "Click the month heading to jump to a year and month. Use the arrow keys to navigate dates.",
          "वर्ष र महिना छान्न महिनाको शीर्षकमा क्लिक गर्नुहोस्। तीर कुञ्जीले मिति सार्नुहोस्।",
        )}
      </p>
      <a href={pathFor("pickers", v)}>
        {t("View picker examples →", "मिति छनोटका उदाहरण हेर्नुहोस् →")}
      </a>
    </>
  );
}
