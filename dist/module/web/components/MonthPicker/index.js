"use strict";

import { monthNames } from "../../../core/index.js";
import { jsx as _jsx } from "react/jsx-runtime";
export function MonthPicker({
  names,
  year,
  month,
  min,
  max,
  lang,
  onSelect
}) {
  return /*#__PURE__*/_jsx("div", {
    className: "nc-months",
    children: (names ?? monthNames[lang]).map((name, i) => /*#__PURE__*/_jsx("button", {
      type: "button",
      "aria-pressed": i + 1 === month,
      disabled: year === min.year && i + 1 < min.month || year === max.year && i + 1 > max.month,
      onClick: () => onSelect({
        year,
        month: i + 1,
        day: 1
      }),
      children: name
    }, name))
  });
}
//# sourceMappingURL=index.js.map