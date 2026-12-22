"use strict";

import { digits } from "../../../core/index.js";
import { jsx as _jsx } from "react/jsx-runtime";
export function YearPicker({
  year,
  month,
  min,
  max,
  lang,
  onSelect
}) {
  return /*#__PURE__*/_jsx("select", {
    "aria-label": lang === "ne" ? "वर्ष" : "Year",
    value: year,
    onChange: e => onSelect({
      year: Number(e.target.value),
      month,
      day: 1
    }),
    children: Array.from({
      length: max.year - min.year + 1
    }, (_, i) => min.year + i).map(y => /*#__PURE__*/_jsx("option", {
      value: y,
      children: digits(y, lang)
    }, y))
  });
}
//# sourceMappingURL=index.js.map