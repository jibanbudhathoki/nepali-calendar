import { useLocale } from "../lib/locale";
import { useEffect, useState } from "react";
import { today, iso, bsToAd, formatBS, digits } from "np-calendar/core";

// GitHub Pages is static. Read the visitor's clock after hydration.
const timeZone = "Asia/Kathmandu";
const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone,
  hourCycle: "h23",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});
const dayKey = new Intl.DateTimeFormat("en-GB", { timeZone });

function useNepalTime(withSeconds) {
  const [value, setValue] = useState(null);
  useEffect(() => {
    let timer, previousDay;
    function refresh() {
      clearTimeout(timer);
      const now = new Date();
      if (withSeconds) {
        setValue(clock.format(now));
      } else {
        const key = dayKey.format(now);
        if (key !== previousDay) {
          previousDay = key;
          setValue(today(now));
        }
      }
      // Re-sync to the wall clock after delayed callbacks or tab suspension.
      if (!document.hidden)
        timer = setTimeout(refresh, 1000 - now.getMilliseconds());
    }
    refresh();
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [withSeconds]);
  return value;
}
export function useNepalToday() {
  return useNepalTime(false);
}

function NepalClock() {
  const { lang, t } = useLocale();
  const time = useNepalTime(true);
  return (
    <time
      className="nepal-clock"
      dateTime={time ?? undefined}
      aria-label={
        time ? t("Nepal time ", "नेपालको समय ") + digits(time, lang) : undefined
      }
    >
      {time ? digits(time, lang) : "--:--:--"}
    </time>
  );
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
      <div className="today-heading">
        <span className="micro">{t("Today in Nepal", "आज नेपालमा")}</span>
        <NepalClock />
      </div>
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
