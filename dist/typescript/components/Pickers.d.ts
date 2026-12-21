import { type CalendarDate } from "../core/index.js";
import { type CalendarProps, type DateRange } from "./Calendar.js";
type Base = Omit<CalendarProps, "onDateSelect" | "range">;
export type DatePickerProps = Base & {
    placeholder?: string;
    onChange?: (date: CalendarDate) => void;
};
export declare function NepaliDatePicker({ placeholder, onChange, value, ...props }: DatePickerProps): import("react").JSX.Element;
export type RangePickerProps = Omit<Base, "value"> & {
    value?: DateRange | null;
    onChange?: (range: DateRange) => void;
};
export declare function NepaliDateRangePicker({ value, onChange, ...props }: RangePickerProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=Pickers.d.ts.map