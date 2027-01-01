import { useLocale } from "../../lib/locale";
import { latest, versions, repo } from "../../lib/routes";
import { Icon } from "../../components/Controls";
export default function Versions() {
  const { t, pathFor } = useLocale();
  return versions.map((ver) => (
    <section key={ver} className="listing">
      <h2>
        v{ver} ·{" "}
        {ver === "2.0.2"
          ? t("Preview", "परीक्षण संस्करण")
          : ver === latest
            ? t("Latest", "पछिल्लो")
            : t("Previous", "अघिल्लो")}
      </h2>
      <p>
        {ver === "2.0.2"
          ? t(
              "Choose Gregorian or Bikram Sambat dates, or switch between them during selection.",
              "ई.सं. वा वि.सं. मा मिति छान्नुहोस् वा छान्दै गर्दा पात्रो बदल्नुहोस्।",
            )
          : ver === latest
            ? t(
                "Offline conversion through 2100 BS and bilingual festival listings for 2075–2083 BS.",
                "वि.सं. २१०० सम्म अफलाइन रूपान्तरण र २०७५–२०८३ का चाडपर्वको द्विभाषिक सूची।",
              )
            : ver === "2.0.0"
              ? t(
                  "Web, mobile and native platform packages, multiple selection, events and customizable controls.",
                  "वेब, मोबाइल र नेटिभ प्याकेज, बहुमिति छनोट, कार्यक्रम र आफूअनुसार मिलाउन सकिने नियन्त्रणहरू।",
                )
              : t(
                  "Original React Native, Expo and JavaScript APIs with single and range pickers.",
                  "एक मिति र अवधि छान्न मिल्ने React Native, Expo र JavaScript का प्रारम्भिक API।",
                )}
      </p>
      <a href={pathFor("guides", ver)}>
        {t("Read v" + ver + " guides", "v" + ver + " को निर्देशिका पढ्नुहोस्")}{" "}
        <Icon name="arrow" />
      </a>
      <a
        href={
          repo +
          (ver === "2.0.2"
            ? "/tree/v2.0.2-development"
            : "/releases/tag/v" + ver)
        }
      >
        {ver === "2.0.2"
          ? t("Development branch", "विकास शाखा")
          : t("GitHub release", "GitHub रिलिज")}{" "}
        <Icon name="up" />
      </a>
    </section>
  ));
}
