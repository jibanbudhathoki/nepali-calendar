import { useLocale } from "../lib/locale";
import { useEffect, useState } from "react";
import { today, iso, bsToAd, formatBS } from "np-calendar/core";

// GitHub Pages serves a static export. Read Nepal's date only in the browser.
export function useNepalToday() {
  const [date, setDate] = useState(null);
  useEffect(() => {
    const refresh = () => {
      const next = today();
      setDate((previous) =>
        previous && iso(previous) === iso(next) ? previous : next,
      );
    };
    refresh();
    const timer = setInterval(refresh, 30000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return date;
}
// Some mobile browsers ship without Nepali locale data.
function gregorian(ad, lang) {
  if (lang === "ne") {
    const months =
      "जनवरी फेब्रुअरी मार्च अप्रिल मे जुन जुलाई अगस्ट सेप्टेम्बर अक्टोबर नोभेम्बर डिसेम्बर".split(
        " ",
      );
    const [year, month, day] = ad.split("-").map(Number);
    return `${day} ${months[month - 1]} ${year}`.replace(
      /[0-9]/g,
      (d) => "०१२३४५६७८९"[d],
    );
  }
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(ad + "T00:00:00Z"));
}
export function Today({ date }) {
  const { t, lang } = useLocale();
  const ad = date && iso(bsToAd(date));
  return (
    <div className="today-line">
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M2 17h20M5 21h14M7 14a5 5 0 0 1 10 0M12 3v2M4 6l2 2m12 0 2-2M1 13h2m18 0h2" />
      </svg>
      <span className="micro">{t("Today in Nepal", "आज नेपालमा")}</span>
      {date && (
        <time dateTime={ad}>
          <strong lang="ne">{formatBS(date, "ne")}</strong>
          <span aria-hidden="true"> · </span>
          {gregorian(ad, lang)}
        </time>
      )}
    </div>
  );
}
