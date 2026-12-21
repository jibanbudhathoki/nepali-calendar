"use strict";

import { useEffect, useMemo, useState } from "react";
import { addMonths, monthGrid, ordinal, minDate, maxDate, today } from "../core/index.js";
export function useNepaliCalendar(options = {}) {
  const {
    minDate: min = minDate,
    maxDate: max = maxDate,
    initialMonth,
    onMonthChange
  } = options;
  const low = ordinal(min),
    high = ordinal(max);
  if (low > high) throw new RangeError("minDate must precede or equal maxDate");
  const [now, setNow] = useState(() => today());
  useEffect(() => {
    const timer = setInterval(() => {
      const next = today();
      setNow(old => ordinal(old) === ordinal(next) ? old : next);
    }, 60000);
    return () => clearInterval(timer);
  }, []);
  const [cursor, setCursor] = useState(initialMonth ?? now);
  const clamp = date => ordinal(date) < low ? min : ordinal(date) > high ? max : date;
  const {
    year,
    month
  } = clamp(cursor);
  const days = useMemo(() => monthGrid(year, month), [year, month]);
  const canPrevious = year !== min.year || month !== min.month;
  const canNext = year !== max.year || month !== max.month;
  function goTo(date) {
    const next = {
      ...clamp(date),
      day: 1
    };
    setCursor(next);
    if (next.year !== year || next.month !== month) onMonthChange?.(next);
  }
  return {
    year,
    month,
    days,
    now,
    canPrevious,
    canNext,
    goTo,
    previousMonth: () => {
      if (canPrevious) goTo(addMonths({
        year,
        month,
        day: 1
      }, -1));
    },
    nextMonth: () => {
      if (canNext) goTo(addMonths({
        year,
        month,
        day: 1
      }, 1));
    },
    goToToday: () => goTo(now),
    inBounds: date => ordinal(date) >= low && ordinal(date) <= high
  };
}
//# sourceMappingURL=useNepaliCalendar.js.map