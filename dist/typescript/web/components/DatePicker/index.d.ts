import { type CalendarDate } from "../../../core/index.js";
import type { CalendarProps } from "../../../types/calendar.js";
export type DatePickerProps = Omit<CalendarProps, "onDateSelect" | "range"> & {
    placeholder?: string;
    onChange?: (date: CalendarDate) => void;
};
export declare function NepaliDatePicker({ placeholder, onChange, value, ...props }: DatePickerProps): import("react").JSX.Element;
//# sourceMappingURL=index.d.ts.map