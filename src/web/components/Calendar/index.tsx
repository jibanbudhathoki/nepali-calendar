import {
  useEffect,
  useState,
  useRef,
  useSyncExternalStore,
  type KeyboardEvent,
} from "react";
import { useCalendarModel } from "../../../hooks/useCalendarModel";
import {
  describeDate,
  digits,
  weekdays,
  bsToAd,
  ordinal,
  fromOrdinal,
  formatBS,
  iso,
  totalDays,
} from "../../../core";
import type { CalendarProps, SingleDateProps } from "../../../types/calendar";
import { themeProps } from "../../themes";
import { useSwipe } from "../../hooks/useSwipe";
import { Day } from "./Day";
import { MonthPicker } from "../MonthPicker";
import { YearPicker } from "../YearPicker";

const subscribe = () => () => {};
const client = () => true,
  server = () => false;

export function NepaliCalendar(props: CalendarProps) {
  const hydrated = useSyncExternalStore(subscribe, client, server);
  // A static Next.js build can be served in another month. Only pre-render a known date.
  const anchor =
    props.initialMonth ??
    props.value ??
    props.range?.start ??
    props.selectedDates?.[0];
  if (!hydrated && !anchor)
    return (
      <div className="nc nc-loading" aria-busy="true" {...themeProps(props)} />
    );
  return <CalendarView {...props} hydrated={hydrated} />;
}
function CalendarView(props: CalendarProps & { hydrated: boolean }) {
  const {
    language: lang = "en",
    weekly = false,
    showEnglishDate = true,
    highlightSaturday = true,
    hydrated,
  } = props;
  const ne = lang === "ne";
  const { nav, year, month, now, stateFor, select } = useCalendarModel(props);
  const [jump, setJump] = useState(false);
  const [focus, setFocus] = useState<number>();
  const [direction, setDirection] = useState(1);
  const panel = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLButtonElement>(null);
  const pending = useRef<number | null>(null);
  const options = {
    names: nav.names[lang],
    year,
    month,
    min: nav.lower,
    max: nav.upper,
    lang,
  };
  const states = nav.days.map((d) => (d ? stateFor(d) : null));
  const available = states.filter((s) => s && !s.disabled);
  const active =
    available.find((s) => ordinal(s!.date.bs) === focus) ??
    available.find((s) => s?.isSelected) ??
    available.find((s) => hydrated && s?.isToday) ??
    available[0];
  const first = nav.days.find(Boolean);
  const key = first ? iso(first.bs) : "";
  function move(dir: number) {
    if (jump) return;
    setDirection(dir);
    if (dir > 0) nav.nextMonth();
    else nav.previousMonth();
  }
  const swipe = useSwipe(move);
  useEffect(() => {
    if (pending.current === null) return;
    panel.current
      ?.querySelector<HTMLButtonElement>('[data-day="' + pending.current + '"]')
      ?.focus();
    pending.current = null;
  }, [focus, key]);
  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    const current = (e.target as HTMLElement).closest<HTMLButtonElement>(
      "button[data-day]",
    );
    if (!current) return;
    const delta: Record<string, number> = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -7,
      ArrowDown: 7,
    };
    const step = delta[e.key];
    if (!step) return;
    e.preventDefault();
    let n = Number(current.dataset.day) + step;
    while (n >= 0 && n < totalDays) {
      const date = fromOrdinal(n);
      if (!nav.inBounds(date)) return;
      if (!stateFor(describeDate(date)).disabled) {
        pending.current = n;
        setFocus(n);
        if (!states.some((s) => s && ordinal(s.date.bs) === n)) {
          setDirection(Math.sign(step));
          nav.goTo(date);
        } else {
          panel.current
            ?.querySelector<HTMLButtonElement>('[data-day="' + n + '"]')
            ?.focus();
          pending.current = null;
        }
        return;
      }
      n += step;
    }
  }
  const arrow = (prev: boolean) => (
    <button
      type="button"
      aria-label={
        weekly
          ? ne
            ? prev
              ? "अघिल्लो हप्ता"
              : "अर्को हप्ता"
            : prev
              ? "Previous week"
              : "Next week"
          : ne
            ? prev
              ? "अघिल्लो महिना"
              : "अर्को महिना"
            : prev
              ? "Previous month"
              : "Next month"
      }
      disabled={prev ? !nav.canPrevious : !nav.canNext}
      onClick={() => {
        setJump(false);
        setDirection(prev ? -1 : 1);
        prev ? nav.previousMonth() : nav.nextMonth();
      }}
    >
      {prev ? "‹" : "›"}
    </button>
  );
  return (
    <section
      className="nc nc-calendar"
      lang={lang}
      {...themeProps(props)}
      aria-label={
        nav.ad
          ? ne
            ? "इस्वी पात्रो"
            : "Gregorian calendar"
          : ne
            ? "नेपाली पात्रो"
            : "Nepali calendar"
      }
      onKeyDown={(e) => {
        if (jump && e.key === "Escape") {
          e.stopPropagation();
          e.preventDefault();
          setJump(false);
          title.current?.focus();
        }
      }}
    >
      <div className="nc-head">
        {arrow(true)}
        <button
          ref={title}
          type="button"
          aria-expanded={jump}
          onClick={() => setJump(!jump)}
        >
          <span aria-live="polite">
            {nav.names[lang][month - 1]} {digits(year, lang)}
          </span>{" "}
          <span aria-hidden>⌄</span>
        </button>
        {arrow(false)}
      </div>
      {jump ? (
        <div className="nc-jump">
          <YearPicker {...options} onSelect={nav.jump} />
          <MonthPicker
            {...options}
            onSelect={(d) => {
              nav.jump(d);
              setJump(false);
              title.current?.focus();
            }}
          />
        </div>
      ) : (
        <>
          <div ref={panel} className="nc-panel" onKeyDown={onKey} {...swipe}>
            <div className="nc-grid" key={key} data-direction={direction}>
              {weekdays[lang].map((day, i) => (
                <span
                  className="nc-label"
                  key={day}
                  data-sat={(highlightSaturday && i === 6) || undefined}
                >
                  {day}
                </span>
              ))}
              {states.map((s, i) =>
                s ? (
                  <Day
                    gregorian={nav.ad}
                    key={iso(s.date.bs)}
                    state={hydrated ? s : { ...s, isToday: false }}
                    lang={lang}
                    showAD={showEnglishDate}
                    saturday={highlightSaturday && i % 7 === 6}
                    active={active === s}
                    select={() => {
                      setFocus(ordinal(s.date.bs));
                      select(s.date);
                    }}
                    renderDay={props.renderDay}
                  />
                ) : (
                  <span key={i} />
                ),
              )}
            </div>
          </div>
          {states.map(
            (s) =>
              s &&
              s.events.map((event, i) => (
                <div className="nc-event" key={iso(s.date.bs) + i}>
                  <i
                    style={{ background: event.color ?? "var(--nc-accent)" }}
                  />
                  {nav.ad
                    ? digits(iso(s.date.ad), lang)
                    : formatBS(s.date.bs, lang)}{" "}
                  · {event.title}
                </div>
              )),
          )}
        </>
      )}
      {hydrated && nav.inBounds(now) && (
        <button
          type="button"
          className="nc-today"
          onClick={() => {
            nav.goToToday();
            setJump(false);
            setFocus(ordinal(now));
          }}
        >
          {ne ? "आज" : "Today"} ·{" "}
          {nav.ad ? digits(iso(bsToAd(now)), lang) : formatBS(now, lang)}
        </button>
      )}
    </section>
  );
}
export function NepaliWeekCalendar(props: SingleDateProps) {
  return <NepaliCalendar {...props} weekly />;
}
