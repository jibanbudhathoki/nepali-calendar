import type { SingleDateProps } from "../Calendar/index.js";
import { type CalendarDate } from "../../core/index.js";
export type InputProps = Pick<SingleDateProps, "language" | "theme" | "colors" | "value" | "minDate" | "maxDate" | "disabledDates" | "isDateDisabled"> & {
    onChange?: (d: CalendarDate) => void;
    onClear?: () => void;
};
export declare function NepaliDateInput(props: InputProps): import("react").JSX.Element;
//# sourceMappingURL=DateInput.d.ts.map