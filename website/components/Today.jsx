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
export function Today({ date }) {
  const ad = date && iso(bsToAd(date));
  return (
    <div className="today-line">
      <span className="micro">Today in Nepal</span>
      {date && (
        <time dateTime={ad}>
          <strong lang="ne">{formatBS(date, "ne")}</strong>
          <span aria-hidden="true"> · </span>
          {new Intl.DateTimeFormat("en-GB", {
            dateStyle: "full",
            timeZone: "UTC",
          }).format(new Date(ad + "T00:00:00Z"))}
        </time>
      )}
    </div>
  );
}
