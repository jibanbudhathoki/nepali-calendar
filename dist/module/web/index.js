"use strict";
"use client";

import { SwipeContext } from "./hooks/useSwipe.js";
import { jsx as _jsx } from "react/jsx-runtime";
export { adToBs, addDays, addMonths, bsToAd, daysInMonth, describeDate, differenceInDays, digits, formatBS, fromOrdinal, holidays2083, holidaysFor, observancesFor, isValidBS, iso, maxDate, minDate, monthGrid, monthNames, ordinal, parseBS, today, totalDays, weekGrid, weekdays } from "../core/index.js";
export { NepaliCalendar, NepaliWeekCalendar } from "./components/Calendar/index.js";
export { NepaliCalendarSheet } from "./components/Calendar/Sheet.js";
export { NepaliDatePicker } from "./components/DatePicker/index.js";
export { NepaliDateInput } from "./components/DatePicker/DateInput.js";
export { NepaliMultiDatePicker } from "./components/DatePicker/MultiDatePicker.js";
export { NepaliDateRangePicker } from "./components/DateRangePicker/index.js";
export { useNepaliCalendar } from "../hooks/useNepaliCalendar.js";
export { palettes } from "../themes/index.js";
export function SwipeProvider({
  children,
  enabled = true
}) {
  return /*#__PURE__*/_jsx(SwipeContext.Provider, {
    value: enabled,
    children: children
  });
}
export { NepaliDateSelect } from "./components/DatePicker/DateSelect.js";
export { useNepaliDatePicker } from "../hooks/useNepaliDatePicker.js";
export { DatePicker, EnglishDatePicker, NeplaiDatePicker } from "./components/DatePicker/Universal.js";
export { useDatePicker } from "../hooks/useDatePicker.js";
export { gregorianGrid, englishMonths } from "../core/index.js";
//# sourceMappingURL=index.js.map