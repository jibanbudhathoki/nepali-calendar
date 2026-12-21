import type { ThemeOptions } from "../../themes/index.js";
import { type CalendarEvent } from "./Events.js";
import { type ReactNode } from "react";
import { type CivilDate, type CalendarDate, type Language } from "../../core/index.js";
import { type NavigationOptions } from "../../hooks/useNepaliCalendar.js";
export type DateRange = {
    start: CivilDate;
    end?: CivilDate;
};
export type DayState = {
    events: readonly CalendarEvent[];
    date: CalendarDate;
    isSelected: boolean;
    isToday: boolean;
    disabled: boolean;
    inRange: boolean;
};
export type CalendarProps = NavigationOptions & ThemeOptions & {
    language?: Language;
    value?: CivilDate | null;
    onDateSelect?: (d: CalendarDate) => void;
    showEnglishDate?: boolean;
    highlightSaturday?: boolean;
    disabledDates?: readonly CivilDate[];
    isDateDisabled?: (d: CalendarDate) => boolean;
    renderDay?: (state: DayState) => ReactNode;
    events?: readonly CalendarEvent[];
    showHolidays?: boolean;
    selectedDates?: readonly CivilDate[];
    weekly?: boolean;
    range?: DateRange | null;
};
export type SingleDateProps = Omit<CalendarProps, "selectedDates" | "weekly" | "range">;
export declare function NepaliCalendar(props: CalendarProps): import("react").JSX.Element;
//# sourceMappingURL=index.d.ts.map