import type { CivilDate } from "../types/index.js";
export type HolidayScope = "national" | "valley" | "hills" | "terai" | "community" | "employees" | "schools";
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
//# sourceMappingURL=holidays.d.ts.map