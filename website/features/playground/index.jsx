import { useLocale } from "../../lib/locale";
import Demo from "../../components/Demo";
export default function Playground({ v }) {
  const { t, pathFor } = useLocale();
  return (
    <>
      <Demo full />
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
