import type { CivilDate } from "../types/index.js";
export type HolidayScope = "calendar" | "national" | "valley" | "hills" | "terai" | "community" | "employees" | "schools";
export declare const holidays2083: {
    bs: Readonly<{
        year: number;
        month: number;
        day: number;
    }>;
    ad: string;
    en: string;
    ne: string;
    scope: HolidayScope;
}[];
export declare function holidaysFor(date: CivilDate, scope?: HolidayScope): {
    bs: Readonly<{
        year: number;
        month: number;
        day: number;
    }>;
    ad: string;
    en: string;
    ne: string;
    scope: HolidayScope;
}[];
/** Source listings include festivals and commemorations. Flags do not imply nationwide closure. */
export declare function observancesFor(date: CivilDate): {
    en: string;
    ne: string;
    isHoliday: boolean;
}[];
//# sourceMappingURL=holidays.d.ts.map