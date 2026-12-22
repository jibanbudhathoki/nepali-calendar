import { useState } from "react";
import {
  NepaliCalendar,
  NepaliDateRangePicker,
  NepaliMultiDatePicker,
  NepaliWeekCalendar,
  NepaliDateInput,
  NepaliDateSelect,
  iso,
  bsToAd,
  formatBS,
} from "np-calendar/react";
import { useNepalToday } from "./Today";
const widgets = {
  Single: NepaliCalendar,
  Range: NepaliDateRangePicker,
  Multiple: NepaliMultiDatePicker,
  Week: NepaliWeekCalendar,
  Fields: NepaliDateSelect,
  Input: NepaliDateInput,
};
export default function Demo({ full = false, initial }) {
  if (full) return <Playground />;
  return <Preview full={false} initial={initial} />;
}
function Playground() {
  const date = useNepalToday();
  return <Preview full initial={date} />;
}
function Preview({ full, initial }) {
  if (!initial)
    return (
      <div
        className="demo loading-calendar"
        aria-busy="true"
        aria-label="Loading current month"
      />
    );
  return <CalendarDemo full={full} initial={initial} />;
}
function CalendarDemo({ full, initial }) {
  const [lang, setLang] = useState("en"),
    [mode, setMode] = useState("Single"),
    [dates, setDates] = useState([initial]),
    [ad, showAD] = useState(true),
    [holidays, showHolidays] = useState(false);
  const Widget = widgets[mode];
  const single = mode === "Single" || mode === "Week";
  const props = {
    initialMonth: initial,
    language: lang,
    showEnglishDate: ad,
    showHolidays: holidays,
  };
  const select = ({ bs }) => setDates([bs]);
  const selection = single
    ? { value: dates[0] ?? null, onDateSelect: select }
    : mode === "Range"
      ? { onChange: ({ start, end }) => setDates(end ? [start, end] : [start]) }
      : mode === "Multiple"
        ? { onChange: setDates }
        : { onChange: select, onClear: () => setDates([]) };
  return (
    <div className={"demo " + (full ? "full" : "")}>
      {full && (
        <div className="modes flex flex-wrap items-center justify-center">
          {Object.keys(widgets).map((m) => (
            <button
              key={m}
              aria-pressed={m === mode}
              onClick={() => {
                if (m !== mode) {
                  setMode(m);
                  setDates([]);
                }
              }}
            >
              {m}
            </button>
          ))}
        </div>
      )}
      <div className="frame min-w-0 rounded-[18px] border border-solid border-rule bg-paper">
        <div className="demohead flex items-center justify-between">
          <span className="micro">
            <i />
            Live preview
          </span>
          <div className="switch">
            {["en", "ne"].map((l) => (
              <button
                key={l}
                aria-pressed={lang === l}
                aria-label={l === "en" ? "English" : "Nepali"}
                onClick={() => setLang(l)}
              >
                {l === "en" ? "EN" : "ने"}
              </button>
            ))}
          </div>
        </div>
        <Widget key={mode} {...props} {...selection} />
        <div className="output" aria-live="polite">
          {dates.length === 0
            ? "Choose a date"
            : dates.map((date) => (
                <div key={iso(date)}>
                  <span>
                    {formatBS(date, lang)} <small>BS</small>
                  </span>
                  <span>
                    {iso(bsToAd(date))} <small>AD</small>
                  </span>
                </div>
              ))}
        </div>
      </div>
      {full && !["Fields", "Input"].includes(mode) && (
        <div className="toggles flex flex-wrap items-center justify-center">
          <label>
            <input
              type="checkbox"
              checked={ad}
              onChange={(e) => showAD(e.target.checked)}
            />{" "}
            Gregorian dates
          </label>
          <label>
            <input
              type="checkbox"
              checked={holidays}
              onChange={(e) => showHolidays(e.target.checked)}
            />{" "}
            2083 holidays
          </label>
        </div>
      )}
    </div>
  );
}
