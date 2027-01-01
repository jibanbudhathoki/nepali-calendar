"use strict";

import { digits, formatBS, iso, ordinal } from "../../../core/index.js";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
export function Day({
  gregorian,
  state,
  lang,
  showAD,
  saturday,
  renderDay,
  select,
  active
}) {
  const {
    date: {
      bs,
      ad
    },
    isToday,
    isSelected,
    inRange,
    events,
    disabled
  } = state;
  const label = [gregorian ? iso(ad) : formatBS(bs, lang), ...(showAD ? [gregorian ? formatBS(bs, lang) : iso(ad)] : []), ...events.map(e => e.title)].join(", ");
  return /*#__PURE__*/_jsx("button", {
    type: "button",
    className: "nc-day",
    tabIndex: active ? 0 : -1,
    "data-day": ordinal(bs),
    "data-range": inRange || undefined,
    "data-sat": saturday || undefined,
    "aria-current": isToday ? "date" : undefined,
    "aria-pressed": isSelected,
    "aria-label": label,
    title: label,
    disabled: disabled,
    onClick: select,
    children: renderDay ? renderDay(state) : /*#__PURE__*/_jsxs(_Fragment, {
      children: [/*#__PURE__*/_jsx("b", {
        children: digits(gregorian ? ad.day : bs.day, lang)
      }), showAD && /*#__PURE__*/_jsx("small", {
        children: gregorian ? digits(bs.day, lang) : ad.day
      }), /*#__PURE__*/_jsx("span", {
        className: "nc-dots",
        "aria-hidden": true,
        children: events.slice(0, 3).map((e, i) => /*#__PURE__*/_jsx("i", {
          style: {
            background: isSelected ? "currentColor" : e.color ?? "var(--nc-accent)"
          }
        }, i))
      })]
    })
  });
}
//# sourceMappingURL=Day.js.map