"use strict";

import { NepaliCalendar } from "../Calendar/index.js";
import { useMultiSelection } from "../../../hooks/useMultiSelection.js";
import { jsx as _jsx } from "react/jsx-runtime";
export function NepaliMultiDatePicker({
  value,
  onChange,
  ...props
}) {
  const {
    dates,
    toggle
  } = useMultiSelection({
    value,
    onChange
  });
  return /*#__PURE__*/_jsx(NepaliCalendar, {
    ...props,
    selectedDates: dates,
    onDateSelect: toggle
  });
}
//# sourceMappingURL=MultiDatePicker.js.map