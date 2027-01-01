"use client";
import { useEffect, useState } from "react";
import {
  DatePicker,
  EnglishDatePicker,
  NepaliCalendar,
  NepaliDateSelect,
  NepaliDatePicker,
  NepaliDateRangePicker,
  NepaliMultiDatePicker,
  NepaliDateInput,
  NepaliWeekCalendar,
  NepaliCalendarSheet,
  SwipeProvider,
  formatBS,
  iso,
  bsToAd,
  type CivilDate,
  type CalendarDate,
  type Language,
} from "np-calendar/react";
const first = { year: 2083, month: 1, day: 1 };
const labels = [
  "Calendar",
  "Date picker",
  "Range",
  "Multiple",
  "Week",
  "Input",
  "Sheet",
  "Year · month · day",
  "AD picker",
  "BS and AD",
];
const names = [
  "NepaliCalendar",
  "NepaliDatePicker",
  "NepaliDateRangePicker",
  "NepaliMultiDatePicker",
  "NepaliWeekCalendar",
  "NepaliDateInput",
  "NepaliCalendarSheet",
  "NepaliDateSelect",
  "EnglishDatePicker",
  "DatePicker",
];
export default function Demo({ framework }: { framework: string }) {
  const [mode, setMode] = useState(0);
  const [lang, language] = useState<Language>("en");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  useEffect(() => {
    let saved;
    try {
      saved = localStorage.getItem("nc-theme");
    } catch {}
    updateTheme(
      saved === "dark" ||
        (!saved && matchMedia("(prefers-color-scheme: dark)").matches)
        ? "dark"
        : "light",
      false,
    );
  }, []);
  function updateTheme(value: "light" | "dark", save = true) {
    setTheme(value);
    document.documentElement.dataset.theme = value;
    if (save)
      try {
        localStorage.setItem("nc-theme", value);
      } catch {}
  }
  const [holidays, show] = useState(true);
  const [english, showAD] = useState(true);
  const [custom, customize] = useState(false);
  const [open, setOpen] = useState(false);
  const [dates, select] = useState<CivilDate[]>([]);
  const props = {
    initialMonth: first,
    language: lang,
    theme,
    showHolidays: holidays,
    showEnglishDate: english,
    disabledDates: [{ ...first, day: 7 }],
    events: [
      {
        date: { ...first, day: 3 },
        title: lang === "ne" ? "बैठक" : "Design review",
        color: "#D6A033",
      },
    ],
    colors: custom ? { accent: "#8348BE", onAccent: "#FFFFFF" } : undefined,
    renderDay: custom
      ? ({ date }: { date: CalendarDate }) => <b>{date.bs.day} ✦</b>
      : undefined,
  };
  const pick = (d: CalendarDate) => select([d.bs]);
  const days = dates
    .map((d) => formatBS(d, lang))
    .join(mode === 2 ? " → " : " · ");
  const component = names[mode];
  return (
    <>
      <header>
        <a href="https://jibanbudhathoki.github.io/nepali-calendar/">
          <b>१</b> Nepali Calendar
        </a>
        <a href="https://github.com/jibanbudhathoki/nepali-calendar/tree/master/example/web">
          Source ↗
        </a>
      </header>
      <main>
        <div className="intro">
          <div className="overline">{framework} / 2.0.2 preview</div>
          <h1>Calendar playground</h1>
          <p>
            Choose a component, then try it with Nepali dates. The preview
            starts in Baisakh 2083.
          </p>
        </div>
        <div className="studio">
          <nav aria-label="Components">
            {labels.map((name, i) => (
              <button
                key={name}
                aria-pressed={i === mode}
                onClick={() => {
                  setMode(i);
                  select([]);
                  setOpen(false);
                }}
              >
                {name}
              </button>
            ))}
          </nav>
          <div className="preview" data-dark={theme === "dark"}>
            <SwipeProvider>
              <div className="frame" key={mode}>
                {mode === 0 && (
                  <NepaliCalendar {...props} onDateSelect={pick} />
                )}
                {mode === 8 && (
                  <EnglishDatePicker
                    {...props}
                    events={props.events.map((e) => ({
                      ...e,
                      date: bsToAd(e.date),
                    }))}
                    disabledDates={props.disabledDates.map(bsToAd)}
                    renderDay={
                      custom ? ({ date }) => <b>{date.ad.day} ✦</b> : undefined
                    }
                    presentation="modal"
                    initialMonth={bsToAd(first)}
                    onChange={pick}
                  />
                )}
                {mode === 9 && (
                  <DatePicker
                    {...props}
                    presentation="sheet"
                    mode="range"
                    onChange={(list) => select(list.map((d) => d.bs))}
                  />
                )}
                {mode === 1 && <NepaliDatePicker {...props} onChange={pick} />}
                {mode === 2 && (
                  <NepaliDateRangePicker
                    {...props}
                    onChange={({ start, end }) =>
                      select(end ? [start, end] : [start])
                    }
                  />
                )}
                {mode === 3 && (
                  <NepaliMultiDatePicker {...props} onChange={select} />
                )}
                {mode === 4 && (
                  <NepaliWeekCalendar {...props} onDateSelect={pick} />
                )}
                {mode === 5 && (
                  <NepaliDateInput
                    {...props}
                    onChange={pick}
                    onClear={() => select([])}
                  />
                )}
                {mode === 7 && <NepaliDateSelect {...props} onChange={pick} />}
                {mode === 6 && (
                  <>
                    <button className="launch" onClick={() => setOpen(true)}>
                      Open calendar
                    </button>
                    <NepaliCalendarSheet
                      {...props}
                      visible={open}
                      onClose={() => setOpen(false)}
                      onDateSelect={pick}
                    />
                  </>
                )}
              </div>
            </SwipeProvider>
          </div>
          <aside>
            <h2>Appearance</h2>
            <label>
              Language
              <select
                value={lang}
                onChange={(e) => language(e.target.value as Language)}
              >
                <option value="en">English</option>
                <option value="ne">नेपाली</option>
              </select>
            </label>
            <label>
              Dark mode
              <input
                type="checkbox"
                checked={theme === "dark"}
                onChange={(e) =>
                  updateTheme(e.target.checked ? "dark" : "light")
                }
              />
            </label>
            {mode !== 5 && (
              <>
                <label>
                  Holidays
                  <input
                    type="checkbox"
                    checked={holidays}
                    onChange={(e) => show(e.target.checked)}
                  />
                </label>
                <label>
                  Gregorian dates
                  <input
                    type="checkbox"
                    checked={english}
                    onChange={(e) => showAD(e.target.checked)}
                  />
                </label>
                <label>
                  Custom day cells
                  <input
                    type="checkbox"
                    checked={custom}
                    onChange={(e) => customize(e.target.checked)}
                  />
                </label>
              </>
            )}
            <h2>Selection</h2>
            <output>{days || "No date selected"}</output>
            {dates.map((d) => (
              <small key={iso(d)}>
                {iso(d)} BS · {iso(bsToAd(d))} AD
              </small>
            ))}
            <p>
              7 Baisakh is disabled. Use the arrow keys or swipe to navigate.
            </p>
          </aside>
        </div>
        <div className="usage">
          <h2>Import in your app</h2>
          <pre>
            {"import { " +
              component +
              " } from 'np-calendar/" +
              (framework === "React" ? "react" : "next") +
              "';\nimport 'np-calendar/styles.css';"}
          </pre>
        </div>
      </main>
    </>
  );
}
