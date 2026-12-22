import type { CalendarProps, DayState } from "../types/calendar.js";
import { type CalendarDate, type CivilDate } from "../core/index.js";
export declare function useCalendarModel(props: CalendarProps): {
    nav: {
        year: number;
        month: number;
        days: (CalendarDate | null)[];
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
    year: number;
    month: number;
    now: Readonly<{
        year: number;
        month: number;
        day: number;
    }>;
    eventsFor: (date: CivilDate, _ad: CivilDate) => import("../index.js").CalendarEvent[];
    stateFor: (date: CalendarDate) => DayState;
    select: (date: CalendarDate) => void;
    selected: Readonly<{
        year: number;
        month: number;
        day: number;
    }> | null | undefined;
};
//# sourceMappingURL=useCalendarModel.d.ts.map