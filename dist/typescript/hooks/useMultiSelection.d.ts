import { type CalendarDate, type CivilDate } from "../core/index.js";
import type { SingleDateProps } from "../types/calendar.js";
export type MultiProps = Omit<SingleDateProps, "value" | "onDateSelect"> & {
    value?: readonly CivilDate[];
    onChange?: (dates: CivilDate[]) => void;
};
export declare function useMultiSelection({ value, onChange }: MultiProps): {
    dates: readonly Readonly<{
        year: number;
        month: number;
        day: number;
    }>[];
    toggle: ({ bs }: CalendarDate) => void;
};
//# sourceMappingURL=useMultiSelection.d.ts.map