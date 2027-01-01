"use strict";

import { useEffect, useState, useRef, useSyncExternalStore } from "react";
import { useCalendarModel } from "../../../hooks/useCalendarModel.js";
import { describeDate, digits, weekdays, bsToAd, ordinal, fromOrdinal, formatBS, iso, totalDays } from "../../../core/index.js";
import { themeProps } from "../../themes/index.js";
import { useSwipe } from "../../hooks/useSwipe.js";
import { Day } from "./Day.js";
import { MonthPicker } from "../MonthPicker/index.js";
import { YearPicker } from "../YearPicker/index.js";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
const subscribe = () => () => {};
const client = () => true,
  server = () => false;
export function NepaliCalendar(props) {
  const hydrated = useSyncExternalStore(subscribe, client, server);
  // A static Next.js build can be served in another month. Only pre-render a known date.
  const anchor = props.initialMonth ?? props.value ?? props.range?.start ?? props.selectedDates?.[0];
  if (!hydrated && !anchor) return /*#__PURE__*/_jsx("div", {
    className: "nc nc-loading",
    "aria-busy": "true",
    ...themeProps(props)
  });
  return /*#__PURE__*/_jsx(CalendarView, {
    ...props,
    hydrated: hydrated
  });
}
function CalendarView(props) {
  const {
    language: lang = "en",
    weekly = false,
    showEnglishDate = true,
    highlightSaturday = true,
    hydrated
  } = props;
  const ne = lang === "ne";
  const {
    nav,
    year,
    month,
    now,
    stateFor,
    select
  } = useCalendarModel(props);
  const [jump, setJump] = useState(false);
  const [focus, setFocus] = useState();
  const [direction, setDirection] = useState(1);
  const panel = useRef(null);
  const title = useRef(null);
  const pending = useRef(null);
  const options = {
    names: nav.names[lang],
    year,
    month,
    min: nav.lower,
    max: nav.upper,
    lang
  };
  const states = nav.days.map(d => d ? stateFor(d) : null);
  const available = states.filter(s => s && !s.disabled);
  const active = available.find(s => ordinal(s.date.bs) === focus) ?? available.find(s => s?.isSelected) ?? available.find(s => hydrated && s?.isToday) ?? available[0];
  const first = nav.days.find(Boolean);
  const key = first ? iso(first.bs) : "";
  function move(dir) {
    if (jump) return;
    setDirection(dir);
    if (dir > 0) nav.nextMonth();else nav.previousMonth();
  }
  const swipe = useSwipe(move);
  useEffect(() => {
    if (pending.current === null) return;
    panel.current?.querySelector('[data-day="' + pending.current + '"]')?.focus();
    pending.current = null;
  }, [focus, key]);
  function onKey(e) {
    const current = e.target.closest("button[data-day]");
    if (!current) return;
    const delta = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -7,
      ArrowDown: 7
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
        if (!states.some(s => s && ordinal(s.date.bs) === n)) {
          setDirection(Math.sign(step));
          nav.goTo(date);
        } else {
          panel.current?.querySelector('[data-day="' + n + '"]')?.focus();
          pending.current = null;
        }
        return;
      }
      n += step;
    }
  }
  const arrow = prev => /*#__PURE__*/_jsx("button", {
    type: "button",
    "aria-label": weekly ? ne ? prev ? "अघिल्लो हप्ता" : "अर्को हप्ता" : prev ? "Previous week" : "Next week" : ne ? prev ? "अघिल्लो महिना" : "अर्को महिना" : prev ? "Previous month" : "Next month",
    disabled: prev ? !nav.canPrevious : !nav.canNext,
    onClick: () => {
      setJump(false);
      setDirection(prev ? -1 : 1);
      prev ? nav.previousMonth() : nav.nextMonth();
    },
    children: prev ? "‹" : "›"
  });
  return /*#__PURE__*/_jsxs("section", {
    className: "nc nc-calendar",
    lang: lang,
    ...themeProps(props),
    "aria-label": nav.ad ? ne ? "इस्वी पात्रो" : "Gregorian calendar" : ne ? "नेपाली पात्रो" : "Nepali calendar",
    onKeyDown: e => {
      if (jump && e.key === "Escape") {
        e.stopPropagation();
        e.preventDefault();
        setJump(false);
        title.current?.focus();
      }
    },
    children: [/*#__PURE__*/_jsxs("div", {
      className: "nc-head",
      children: [arrow(true), /*#__PURE__*/_jsxs("button", {
        ref: title,
        type: "button",
        "aria-expanded": jump,
        onClick: () => setJump(!jump),
        children: [/*#__PURE__*/_jsxs("span", {
          "aria-live": "polite",
          children: [nav.names[lang][month - 1], " ", digits(year, lang)]
        }), " ", /*#__PURE__*/_jsx("span", {
          "aria-hidden": true,
          children: "\u2304"
        })]
      }), arrow(false)]
    }), jump ? /*#__PURE__*/_jsxs("div", {
      className: "nc-jump",
      children: [/*#__PURE__*/_jsx(YearPicker, {
        ...options,
        onSelect: nav.jump
      }), /*#__PURE__*/_jsx(MonthPicker, {
        ...options,
        onSelect: d => {
          nav.jump(d);
          setJump(false);
          title.current?.focus();
        }
      })]
    }) : /*#__PURE__*/_jsxs(_Fragment, {
      children: [/*#__PURE__*/_jsx("div", {
        ref: panel,
        className: "nc-panel",
        onKeyDown: onKey,
        ...swipe,
        children: /*#__PURE__*/_jsxs("div", {
          className: "nc-grid",
          "data-direction": direction,
          children: [weekdays[lang].map((day, i) => /*#__PURE__*/_jsx("span", {
            className: "nc-label",
            "data-sat": highlightSaturday && i === 6 || undefined,
            children: day
          }, day)), states.map((s, i) => s ? /*#__PURE__*/_jsx(Day, {
            gregorian: nav.ad,
            state: hydrated ? s : {
              ...s,
              isToday: false
            },
            lang: lang,
            showAD: showEnglishDate,
            saturday: highlightSaturday && i % 7 === 6,
            active: active === s,
            select: () => {
              setFocus(ordinal(s.date.bs));
              select(s.date);
            },
            renderDay: props.renderDay
          }, iso(s.date.bs)) : /*#__PURE__*/_jsx("span", {}, i))]
        }, key)
      }), states.map(s => s && s.events.map((event, i) => /*#__PURE__*/_jsxs("div", {
        className: "nc-event",
        children: [/*#__PURE__*/_jsx("i", {
          style: {
            background: event.color ?? "var(--nc-accent)"
          }
        }), nav.ad ? digits(iso(s.date.ad), lang) : formatBS(s.date.bs, lang), " ", "\xB7 ", event.title]
      }, iso(s.date.bs) + i)))]
    }), hydrated && nav.inBounds(now) && /*#__PURE__*/_jsxs("button", {
      type: "button",
      className: "nc-today",
      onClick: () => {
        nav.goToToday();
        setJump(false);
        setFocus(ordinal(now));
      },
      children: [ne ? "आज" : "Today", " \xB7", " ", nav.ad ? digits(iso(bsToAd(now)), lang) : formatBS(now, lang)]
    })]
  });
}
export function NepaliWeekCalendar(props) {
  return /*#__PURE__*/_jsx(NepaliCalendar, {
    ...props,
    weekly: true
  });
}
//# sourceMappingURL=index.js.map