import type { SingleDateProps } from "../types/calendar.js";
import { type CalendarDate } from "../core/index.js";
export type InputProps = Pick<SingleDateProps, "language" | "theme" | "colors" | "value" | "minDate" | "maxDate" | "disabledDates" | "isDateDisabled"> & {
    onChange?: (d: CalendarDate) => void;
    onClear?: () => void;
};
export declare function useDateInput(props: InputProps): {
    text: string;
    error: boolean;
    ne: boolean;
    submit: () => void;
    change: (next: string) => void;
};
//# sourceMappingURL=useDateInput.d.ts.map