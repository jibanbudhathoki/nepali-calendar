import { type CalendarDate } from "../core/index.js";
import type { CalendarProps, DateRange } from "../types/calendar.js";
export type RangePickerProps = Omit<CalendarProps, "value" | "onDateSelect" | "range"> & {
    value?: DateRange | null;
    onChange?: (range: DateRange) => void;
};
export declare function useRangeSelection({ value, onChange }: RangePickerProps): {
    range: DateRange | null;
    select: ({ bs }: CalendarDate) => void;
};
//# sourceMappingURL=useRangeSelection.d.ts.map