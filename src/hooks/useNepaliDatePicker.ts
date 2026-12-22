import {
  describeDate,
  daysInMonth,
  digits,
  monthNames,
  maxDate,
  minDate,
  type CalendarDate,
} from "../core";
import type { SingleDateProps } from "../types/calendar";
import { useCalendarModel } from "./useCalendarModel";

export type DateSelectProps = Omit<
  SingleDateProps,
  "onDateSelect" | "renderDay"
> & { onChange?: (date: CalendarDate) => void };
export type DateOption = { value: number; label: string; disabled: boolean };
export type DatePart = "year" | "month" | "day";

/** All options use one-based BS values. Changing year or month previews a new list of days. */
export function useNepaliDatePicker(props: DateSelectProps = {}) {
  const {
    minDate: min = minDate,
    maxDate: max = maxDate,
    language: lang = "en",
    onChange,
  } = props;
  const { nav, year, month, stateFor, select, selected } = useCalendarModel({
    ...props,
    onDateSelect: onChange,
  });
  const day =
    selected?.year === year && selected.month === month ? selected.day : null;
  const years = Array.from({ length: max.year - min.year + 1 }, (_, i) => ({
    value: min.year + i,
    label: digits(min.year + i, lang),
    disabled: false,
  }));
  const months = monthNames[lang].map((label, i) => ({
    value: i + 1,
    label,
    disabled:
      (year === min.year && i + 1 < min.month) ||
      (year === max.year && i + 1 > max.month),
  }));
  const days = Array.from({ length: daysInMonth(year, month) }, (_, i) => {
    const date = describeDate({ year, month, day: i + 1 });
    return {
      value: i + 1,
      label: digits(i + 1, lang),
      disabled: stateFor(date).disabled,
    };
  });
  function choose(part: DatePart, value: number) {
    const items = part === "year" ? years : part === "month" ? months : days;
    if (!items.some((o) => o.value === value && !o.disabled)) return false;
    if (part === "day") select(describeDate({ year, month, day: value }));
    else nav.goTo({ year, month, day: 1, [part]: value });
    return true;
  }
  const labels =
    lang === "ne"
      ? { year: "वर्ष", month: "महिना", day: "गते" }
      : { year: "Year", month: "Month", day: "Day" };
  const fields = [
    { part: "year", options: years, value: year },
    { part: "month", options: months, value: month },
    { part: "day", options: days, value: day },
  ] as const;
  return {
    year,
    month,
    day,
    years,
    months,
    days,
    fields,
    labels,
    choose,
    selected,
    nav,
    stateFor,
  };
}
