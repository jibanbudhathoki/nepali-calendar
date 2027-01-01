import type { CivilDate } from "../core/index.js";
export type NavigationOptions = {
    displayCalendar?: "bs" | "ad";
    initialMonth?: CivilDate;
    minDate?: CivilDate;
    maxDate?: CivilDate;
    onMonthChange?: (first: CivilDate) => void;
};
export declare function useNepaliCalendar(options?: NavigationOptions, weekly?: boolean): {
    year: number;
    month: number;
    days: (import("../index.js").CalendarDate | null)[];
    jump: (d: CivilDate) => void;
    lower: Readonly<{
        year: number;
        month: number;
        day: number;
    }>;
    upper: Readonly<{
        year: number;
        month: number;
        day: number;
    }>;
    names: {
        en: string[];
        ne: string[];
    };
    ad: boolean;
    anchor: Readonly<{
        year: number;
        month: number;
        day: number;
    }>;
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