"use strict";

import { useState } from "react";
import { NepaliCalendar } from "../Calendar/index.js";
import { ordinal } from "../../core/index.js";
import { jsx as _jsx } from "react/jsx-runtime";
export function NepaliMultiDatePicker({
  value,
  onChange,
  ...props
}) {
  const [local, setLocal] = useState([]);
  const dates = value ?? local;
  return /*#__PURE__*/_jsx(NepaliCalendar, {
    ...props,
    selectedDates: dates,
    onDateSelect: ({
      bs
    }) => {
      const others = dates.filter(d => ordinal(d) !== ordinal(bs));
      const next = others.length === dates.length ? [...others, bs].sort((a, b) => ordinal(a) - ordinal(b)) : others;
      setLocal(next);
      onChange?.(next);
    }
  });
}
//# sourceMappingURL=MultiDatePicker.js.map