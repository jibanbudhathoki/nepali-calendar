import type { palettes } from "../themes/index.js";
import type { CivilDate, Language } from "./index.js";
export type JumpProps = {
    names?: readonly string[];
    year: number;
    month: number;
    min: CivilDate;
    max: CivilDate;
    lang: Language;
    c: typeof palettes.light;
    onSelect: (date: CivilDate) => void;
};
//# sourceMappingURL=pickers.d.ts.map