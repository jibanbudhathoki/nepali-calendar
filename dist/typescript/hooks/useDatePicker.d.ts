import { type CalendarDate, type CivilDate } from "../core/index.js";
import type { SingleDateProps } from "../types/calendar.js";
export type CalendarType = "ad" | "bs" | "both";
export type PickerOptions = Omit<SingleDateProps, "displayCalendar" | "onDateSelect" | "value"> & {
    defaultCalendar?: "ad" | "bs";
    presentation?: "inline" | "modal" | "sheet";
    placeholder?: string;
} & ({
    mode?: "single";
    value?: CivilDate | null;
    onChange?: (date: CalendarDate) => void;
} | {
    mode: "range" | "multiple";
    value?: readonly CivilDate[];
    onChange?: (dates: CalendarDate[]) => void;
});
export type UniversalDatePickerProps = PickerOptions & {
    calendarType?: CalendarType;
};
export declare function useDatePicker(p: UniversalDatePickerProps): {
    open: boolean;
    setOpen: import("react").Dispatch<import("react").SetStateAction<boolean>>;
    view: "bs" | "ad";
    setTab: import("react").Dispatch<import("react").SetStateAction<"bs" | "ad">>;
    calendar: SingleDateProps & {
        selectedDates?: CivilDate[];
        range?: {
            start: CivilDate;
            end?: CivilDate;
        } | null;
    };
    label: string;
    canSwitch: boolean;
    done: string;
};
//# sourceMappingURL=useDatePicker.d.ts.map