import type { ReactNode } from "react";
export { adToBs, addDays, addMonths, bsToAd, daysInMonth, describeDate, differenceInDays, digits, formatBS, fromOrdinal, holidays2083, holidaysFor, observancesFor, type HolidayScope, isValidBS, iso, maxDate, minDate, monthGrid, monthNames, ordinal, parseBS, today, totalDays, weekGrid, weekdays, type CivilDate, type CalendarDate, type Language, } from "../core/index.js";
export { NepaliCalendar, NepaliWeekCalendar } from "./components/Calendar/index.js";
export { NepaliCalendarSheet } from "./components/Calendar/Sheet.js";
export { NepaliDatePicker, type DatePickerProps, } from "./components/DatePicker/index.js";
export { NepaliDateInput, type InputProps, } from "./components/DatePicker/DateInput.js";
export { NepaliMultiDatePicker, type MultiProps, } from "./components/DatePicker/MultiDatePicker.js";
export { NepaliDateRangePicker, type RangePickerProps, } from "./components/DateRangePicker/index.js";
export { useNepaliCalendar, type NavigationOptions, } from "../hooks/useNepaliCalendar.js";
export { palettes } from "../themes/index.js";
export type { CalendarEvent } from "../components/Calendar/Events.js";
export type { CalendarProps, DayState, DateRange, SingleDateProps, } from "../types/calendar.js";
export declare function SwipeProvider({ children, enabled, }: {
    children: ReactNode;
    enabled?: boolean;
}): import("react").JSX.Element;
export { NepaliDateSelect } from "./components/DatePicker/DateSelect.js";
export { useNepaliDatePicker, type DateSelectProps, type DatePart, type DateOption, } from "../hooks/useNepaliDatePicker.js";
export { DatePicker, EnglishDatePicker, NeplaiDatePicker, } from "./components/DatePicker/Universal.js";
export { useDatePicker, type CalendarType, type PickerOptions, type UniversalDatePickerProps, } from "../hooks/useDatePicker.js";
export { gregorianGrid, englishMonths } from "../core/index.js";
//# sourceMappingURL=index.d.ts.map