"use strict";

import { useState } from "react";
import { NepaliCalendar } from "../Calendar/index.js";
import { ordinal } from "../../core/index.js";
import { jsx as _jsx } from "react/jsx-runtime";
export function NepaliDateRangePicker({
  value,
  onChange,
  ...props
}) {
  const [local, setLocal] = useState(null);
  const range = value === undefined ? local : value;
  function select({
    bs
  }) {
    const next = !range || range.end ? {
      start: bs
    } : ordinal(bs) < ordinal(range.start) ? {
      start: bs,
      end: range.start
    } : {
      start: range.start,
      end: bs
    };
    setLocal(next);
    onChange?.(next);
  }
  return /*#__PURE__*/_jsx(NepaliCalendar, {
    ...props,
    range: range,
    onDateSelect: select
  });
}
//# sourceMappingURL=index.js.map