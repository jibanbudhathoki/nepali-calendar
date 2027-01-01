import { useEffect, useMemo, useState } from "react";
import {
  adToBs,
  bsToAd,
  gregorianGrid,
  monthNames,
  englishMonths,
  weekGrid,
  fromOrdinal,
  describeDate,
  monthGrid,
  ordinal,
  minDate,
  maxDate,
  today,
} from "../core";
import type { CivilDate } from "../core";

export type NavigationOptions = {
  displayCalendar?: "bs" | "ad";
  initialMonth?: CivilDate;
  minDate?: CivilDate;
  maxDate?: CivilDate;
  onMonthChange?: (first: CivilDate) => void;
};
export function useNepaliCalendar(
  options: NavigationOptions = {},
  weekly = false,
) {
  const {
    minDate: min = minDate,
    maxDate: max = maxDate,
    initialMonth,
    onMonthChange,
  } = options;
  const low = ordinal(min),
    high = ordinal(max);
  if (low > high) throw new RangeError("minDate must precede or equal maxDate");
  const [now, setNow] = useState(() => today());
  useEffect(() => {
    const timer = setInterval(() => {
      const next = today();
      setNow((old) => (ordinal(old) === ordinal(next) ? old : next));
    }, 60000);
    return () => clearInterval(timer);
  }, []);
  const [cursor, setCursor] = useState(initialMonth ?? now);
  const clamp = (date: CivilDate) =>
    ordinal(date) < low ? min : ordinal(date) > high ? max : date;
  const anchor = clamp(cursor);
  const ad = options.displayCalendar === "ad";
  const display = ad ? bsToAd : (d: CivilDate) => d;
  const { year, month } = display(anchor);
  const lower = display(min),
    upper = display(max);
  const monthId = (d: CivilDate) => d.year * 12 + d.month;
  function jump(d: CivilDate) {
    if (monthId(d) <= monthId(lower)) return goTo(min);
    if (monthId(d) > monthId(upper)) return goTo(max);
    goTo(ad ? adToBs(d) : d);
  }
  function shift(delta: number) {
    const index = year * 12 + month - 1 + delta;
    jump({ year: Math.floor(index / 12), month: (index % 12) + 1, day: 1 });
  }
  const sun = ordinal(anchor) - describeDate(anchor).weekday;
  const grid = useMemo(
    () => (ad ? gregorianGrid : monthGrid)(year, month),
    [ad, year, month],
  );
  const days = weekly ? weekGrid(anchor) : grid;
  const canPrevious = weekly
    ? sun > low
    : year !== lower.year || month !== lower.month;
  const canNext = weekly
    ? sun + 7 <= high
    : year !== upper.year || month !== upper.month;
  function goTo(date: CivilDate) {
    const target = clamp(date);
    const next = { ...display(target), day: 1 };
    setCursor(target);
    if (next.year !== year || next.month !== month) onMonthChange?.(next);
  }
  return {
    year,
    month,
    days,
    jump,
    lower,
    upper,
    names: ad ? englishMonths : monthNames,
    ad,
    anchor,
    now,
    canPrevious,
    canNext,
    goTo,
    previousMonth: () => {
      if (canPrevious)
        weekly ? goTo(fromOrdinal(Math.max(low, sun - 7))) : shift(-1);
    },
    nextMonth: () => {
      if (canNext) weekly ? goTo(fromOrdinal(sun + 7)) : shift(1);
    },
    goToToday: () => goTo(now),
    inBounds: (date: CivilDate) =>
      ordinal(date) >= low && ordinal(date) <= high,
  };
}
