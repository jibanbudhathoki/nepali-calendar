import { type Language, type CivilDate } from "../core/index.js";
import type { palettes } from "./Calendar.js";
type Props = {
    year: number;
    month: number;
    min: CivilDate;
    max: CivilDate;
    lang: Language;
    c: typeof palettes.light;
    onSelect: (date: CivilDate) => void;
};
export declare function MonthJump({ year, month, min, max, lang, c, onSelect }: Props): import("react").JSX.Element;
export {};
//# sourceMappingURL=MonthJump.d.ts.map