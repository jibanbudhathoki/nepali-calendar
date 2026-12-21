import { type SingleDateProps } from "../Calendar/index.js";
import { type CivilDate } from "../../core/index.js";
export type MultiProps = Omit<SingleDateProps, "value" | "onDateSelect"> & {
    value?: readonly CivilDate[];
    onChange?: (dates: CivilDate[]) => void;
};
export declare function NepaliMultiDatePicker({ value, onChange, ...props }: MultiProps): import("react").JSX.Element;
//# sourceMappingURL=MultiDatePicker.d.ts.map