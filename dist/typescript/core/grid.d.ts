import type { CivilDate, CalendarDate } from "../types/index.js";
export declare function describeDate(bs: CivilDate): CalendarDate;
export declare function monthGrid(year: number, month: number): (CalendarDate | null)[];
export declare function weekGrid(anchor: CivilDate): (CalendarDate | null)[];
export declare const englishMonths: {
    en: string[];
    ne: string[];
};
export declare function gregorianGrid(year: number, month: number): (CalendarDate | null)[];
//# sourceMappingURL=grid.d.ts.map