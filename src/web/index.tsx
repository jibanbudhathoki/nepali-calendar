"use client";
import type { ReactNode } from "react";
import { SwipeContext } from "./hooks/useSwipe";
export {
  adToBs,
  addDays,
  addMonths,
  bsToAd,
  daysInMonth,
  describeDate,
  differenceInDays,
  digits,
  formatBS,
  fromOrdinal,
  holidays2083,
  holidaysFor,
  observancesFor,
  type HolidayScope,
  isValidBS,
  iso,
  maxDate,
  minDate,
  monthGrid,
  monthNames,
  ordinal,
  parseBS,
  today,
  totalDays,
  weekGrid,
  weekdays,
  type CivilDate,
  type CalendarDate,
  type Language,
} from "../core";
export { NepaliCalendar, NepaliWeekCalendar } from "./components/Calendar";
export { NepaliCalendarSheet } from "./components/Calendar/Sheet";
export {
  NepaliDatePicker,
  type DatePickerProps,
} from "./components/DatePicker";
export {
  NepaliDateInput,
  type InputProps,
} from "./components/DatePicker/DateInput";
export {
  NepaliMultiDatePicker,
  type MultiProps,
} from "./components/DatePicker/MultiDatePicker";
export {
  NepaliDateRangePicker,
  type RangePickerProps,
} from "./components/DateRangePicker";
export {
  useNepaliCalendar,
  type NavigationOptions,
} from "../hooks/useNepaliCalendar";
export { palettes } from "../themes";
export type { CalendarEvent } from "../components/Calendar/Events";
export type {
  CalendarProps,
  DayState,
  DateRange,
  SingleDateProps,
} from "../types/calendar";
export function SwipeProvider({
  children,
  enabled = true,
}: {
  children: ReactNode;
  enabled?: boolean;
}) {
  return (
    <SwipeContext.Provider value={enabled}>{children}</SwipeContext.Provider>
  );
}
export { NepaliDateSelect } from "./components/DatePicker/DateSelect";
export {
  useNepaliDatePicker,
  type DateSelectProps,
  type DatePart,
  type DateOption,
} from "../hooks/useNepaliDatePicker";
export {
  DatePicker,
  EnglishDatePicker,
  NeplaiDatePicker,
} from "./components/DatePicker/Universal";
export {
  useDatePicker,
  type CalendarType,
  type PickerOptions,
  type UniversalDatePickerProps,
} from "../hooks/useDatePicker";
export { gregorianGrid, englishMonths } from "../core";
