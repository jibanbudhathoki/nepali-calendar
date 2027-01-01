import { useLocale } from "../../lib/locale";
import Landscape from "./Contours";
import { Today, useNepalToday } from "../../components/Today";
import { formatBS, iso, bsToAd } from "np-calendar/core";
import { Icon, Copy } from "../../components/Controls";
import PlatformSupport from "./PlatformSupport";
import Demo from "../../components/Demo";
import { latest } from "../../lib/routes";
export default function Home({ v }) {
  const { pathFor, descriptions, t, ne } = useLocale();
  const old = v === "1.0.0";
  const date = useNepalToday();
  const command =
    v === "2.0.2"
      ? "npm i github:jibanbudhathoki/nepali-calendar#v2.0.2"
      : "npm i np-calendar" + (v !== latest ? "@" + v : "");
  return (
    <main id="main" className="home">
      <section className="hero">
        <div className="hero-content wrap grid min-w-0 items-center min-[841px]:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div>
            <a className="micro release" href={pathFor("versions", v)}>
              <span>v{v}</span>{" "}
              {v !== latest
                ? t("Previous release", "अघिल्लो संस्करण")
                : t("Latest release", "पछिल्लो संस्करण")}
              <Icon name="up" size={14} />
            </a>
            <h1>
              {t("Nepali", "नेपाली")} <em>{t("Calendar", "पात्रो")}</em>
            </h1>
            <p>
              {v === "2.0.2"
                ? t(
                    "Pick dates in AD or BS. Switch calendars without losing your selection, even offline.",
                    "ई.सं. वा वि.सं. मा मिति छान्नुहोस्। अफलाइन हुँदा पनि छानेको मिति नहराई पात्रो बदल्नुहोस्।",
                  )
                : old
                  ? t(
                      "Offline Bikram Sambat conversion and date pickers for React Native, Expo and JavaScript.",
                      "React Native, Expo र JavaScript मा अफलाइन मिति छान्नुहोस् र विक्रम संवत्‌मा रूपान्तरण गर्नुहोस्।",
                    )
                  : t(
                      "Add a Bikram Sambat date picker to your app. Convert dates between BS and AD, even offline.",
                      "आफ्नो एपमा नेपाली मिति छान्ने सुविधा थप्नुहोस्। इन्टरनेटबिना पनि वि.सं. र ई.सं. बीच मिति बदल्नुहोस्।",
                    )}
            </p>
            <div className="command flex items-center gap-3 rounded-[10px] border border-solid border-rule bg-panel">
              <span>$</span>
              <code>{command}</code>
              <Copy text={command} />
            </div>
            <div className="actions">
              <a className="primary" href={pathFor("installation", v)}>
                {t("Get started", "सुरु गर्नुहोस्")} <Icon name="arrow" />
              </a>
              <a href={pathFor(old ? "guides" : "playground", v)}>
                {old
                  ? t("Browse guides", "निर्देशिका हेर्नुहोस्")
                  : t("Open playground", "प्रयोग गरेर हेर्नुहोस्")}{" "}
                <Icon name="up" size={16} />
              </a>
            </div>
            <Today date={date} />
          </div>
          <div className="visual grid min-w-0 place-items-center">
            <Landscape />
            {old ? (
              <div className="frame legacy rounded-[18px] border border-solid border-rule bg-paper">
                <span className="micro">{t("BS → AD", "वि.सं. → ई.सं.")}</span>
                <h2 lang="ne">{date && formatBS(date, "ne")}</h2>
                <p>{date && iso(bsToAd(date))}</p>
                <a href={pathFor("core", v)}>
                  {t("Conversion guide →", "रूपान्तरण निर्देशिका →")}
                </a>
              </div>
            ) : (
              <Demo initial={date} />
            )}
          </div>
        </div>
      </section>
      <div className="wrap">
        <PlatformSupport version={v} />
        <section className="features grid min-[841px]:grid-cols-3">
          {[
            ["book", "guides", "Browse guides"],
            ["terminal", "core", "Convert dates"],
            ["layers", "custom-ui", "Build custom controls"],
          ].map(([icon, s, title]) => (
            <a key={s} href={pathFor(s, v)}>
              <Icon name={icon} size={24} />
              <h3>
                {ne
                  ? {
                      guides: "निर्देशिका हेर्नुहोस्",
                      core: "मिति बदल्नुहोस्",
                      "custom-ui": "आफ्नै नियन्त्रण बनाउनुहोस्",
                    }[s]
                  : title}{" "}
                <Icon name="arrow" />
              </h3>
              <p>{descriptions[s]}</p>
            </a>
          ))}
        </section>
      </div>
    </main>
  );
}
