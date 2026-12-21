import { type CalendarProps } from "../Calendar/index.js";
import { type CalendarDate } from "../../core/index.js";
type Base = Omit<CalendarProps, "onDateSelect" | "range">;
export type DatePickerProps = Base & {
    placeholder?: string;
    onChange?: (date: CalendarDate) => void;
};
export declare function NepaliDatePicker({ placeholder, onChange, value, ...props }: DatePickerProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=index.d.ts.map