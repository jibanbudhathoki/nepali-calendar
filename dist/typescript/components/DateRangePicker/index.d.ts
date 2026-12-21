import { type CalendarProps } from "../Calendar/index.js";
import type { DateRange } from "../Calendar/index.js";
export type RangePickerProps = Omit<CalendarProps, "value" | "onDateSelect" | "range"> & {
    value?: DateRange | null;
    onChange?: (range: DateRange) => void;
};
export declare function NepaliDateRangePicker({ value, onChange, ...props }: RangePickerProps): import("react").JSX.Element;
//# sourceMappingURL=index.d.ts.map