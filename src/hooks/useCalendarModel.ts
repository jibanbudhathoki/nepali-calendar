import { useState, useMemo } from "react";
import type { CalendarProps, DayState } from "../types/calendar";
import { ordinal, type CalendarDate, type CivilDate } from "../core";
import { indexEvents } from "../components/Calendar/Events";
import { useNepaliCalendar } from "./useNepaliCalendar";
export function useCalendarModel(props: CalendarProps) {
  const { language: lang = "en", range } = props;
  const eventsFor = useMemo(
    () => indexEvents(props.events ?? [], !!props.showHolidays, lang),
    [props.events, props.showHolidays, lang],
  );
  const multiple = props.selectedDates
    ? new Set(props.selectedDates.map(ordinal))
    : null;

  const [internal, setInternal] = useState<CivilDate>();
  const selected = props.value === undefined ? internal : props.value;
  const nav = useNepaliCalendar(
    {
      ...props,
      initialMonth:
        props.initialMonth ??
        selected ??
        range?.start ??
        props.selectedDates?.[0],
    },
    props.weekly,
  );
  const { year, month, now } = nav;
  const blocked = new Set(props.disabledDates?.map(ordinal));
  const start = range ? ordinal(range.start) : undefined,
    end = range?.end ? ordinal(range.end) : undefined;

  function stateFor(date: CalendarDate): DayState {
    const { bs, ad } = date,
      n = ordinal(bs);
    const events = eventsFor(bs, ad);
    const isSelected = multiple
      ? multiple.has(n)
      : range !== undefined
        ? n === start || n === end
        : !!selected && n === ordinal(selected);
    const inRange =
      start !== undefined && end !== undefined && start < n && n < end;
    const isToday = n === ordinal(now);
    const disabled =
      !nav.inBounds(bs) || blocked.has(n) || !!props.isDateDisabled?.(date);

    return { date, events, isSelected, inRange, isToday, disabled };
  }
  function select(date: CalendarDate) {
    if (props.value === undefined) setInternal(date.bs);
    if (props.displayCalendar) nav.goTo(date.bs);
    props.onDateSelect?.(date);
  }
  return { nav, year, month, now, eventsFor, stateFor, select, selected };
}
