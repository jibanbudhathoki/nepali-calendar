"use strict";

import { NepaliCalendar } from "../Calendar/index.js";
import { useRangeSelection } from "../../../hooks/useRangeSelection.js";
import { jsx as _jsx } from "react/jsx-runtime";
export function NepaliDateRangePicker({
  value,
  onChange,
  ...props
}) {
  const {
    range,
    select
  } = useRangeSelection({
    value,
    onChange
  });
  return /*#__PURE__*/_jsx(NepaliCalendar, {
    ...props,
    range: range,
    onDateSelect: select
  });
}
//# sourceMappingURL=index.js.map