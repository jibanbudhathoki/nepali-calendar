import type { CivilDate } from "../core/index.js";
export type NavigationOptions = {
    initialMonth?: CivilDate;
    minDate?: CivilDate;
    maxDate?: CivilDate;
    onMonthChange?: (first: CivilDate) => void;
};
export declare function useNepaliCalendar(options?: NavigationOptions, weekly?: boolean): {
    year: number;
    month: number;
    days: (import("../index.js").CalendarDate | null)[];
    now: Readonly<{
        year: number;
        month: number;
        day: number;
    }>;
    canPrevious: boolean;
    canNext: boolean;
    goTo: (date: CivilDate) => void;
    previousMonth: () => void;
    nextMonth: () => void;
    goToToday: () => void;
    inBounds: (date: CivilDate) => boolean;
};
//# sourceMappingURL=useNepaliCalendar.d.ts.map