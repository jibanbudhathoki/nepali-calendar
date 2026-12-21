import { type CivilDate, type CalendarDate } from "../core/index.js";
import { type CalendarProps } from "./Calendar.js";
type Single = Omit<CalendarProps, "selectedDates" | "weekly" | "range">;
export declare function NepaliWeekCalendar(props: Single): import("react").JSX.Element;
export type MultiProps = Omit<Single, "value" | "onDateSelect"> & {
    value?: readonly CivilDate[];
    onChange?: (dates: CivilDate[]) => void;
};
export declare function NepaliMultiDatePicker({ value, onChange, ...props }: MultiProps): import("react").JSX.Element;
export type InputProps = Pick<Single, "language" | "theme" | "colors" | "value" | "minDate" | "maxDate" | "disabledDates" | "isDateDisabled"> & {
    onChange?: (d: CalendarDate) => void;
    onClear?: () => void;
};
export declare function NepaliDateInput(props: InputProps): import("react").JSX.Element;
export declare function NepaliCalendarSheet({ visible, onClose, onDateSelect, ...props }: Single & {
    visible: boolean;
    onClose: () => void;
}): import("react").JSX.Element;
export {};
//# sourceMappingURL=Extras.d.ts.map