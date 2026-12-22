import { type Language } from "../../../core/index.js";
import type { DayState, CalendarProps } from "../../../types/calendar.js";
export declare function Day({ state, lang, showAD, saturday, renderDay, select, active, }: {
    state: DayState;
    lang: Language;
    showAD: boolean;
    saturday: boolean;
    active: boolean;
    renderDay: CalendarProps["renderDay"];
    select: () => void;
}): import("react").JSX.Element;
//# sourceMappingURL=Day.d.ts.map