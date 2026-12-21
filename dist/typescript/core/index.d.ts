/** Months and days start at one. Dates never carry a time of day. */
export type CivilDate = Readonly<{
    year: number;
    month: number;
    day: number;
}>;
export type Language = "en" | "ne";
export type CalendarDate = {
    bs: CivilDate;
    ad: CivilDate;
    weekday: number;
};
export declare const monthNames: {
    en: string[];
    ne: string[];
};
export declare const weekdays: {
    en: string[];
    ne: string[];
};
export declare function digits(value: string | number, lang?: Language): string;
export declare function iso(d: CivilDate): string;
export declare function formatBS(d: CivilDate, lang?: Language): string;
export declare const totalDays: number;
export declare const minDate: CivilDate;
export declare const maxDate: CivilDate;
export declare function daysInMonth(year: number, month: number): number;
export declare function isValidBS(d: CivilDate): boolean;
export declare function ordinal(d: CivilDate): number;
export declare function fromOrdinal(n: number): CivilDate;
export declare function bsToAd(d: CivilDate): Readonly<{
    year: number;
    month: number;
    day: number;
}>;
export declare function adToBs(d: CivilDate): Readonly<{
    year: number;
    month: number;
    day: number;
}>;
export declare function today(now?: Date): Readonly<{
    year: number;
    month: number;
    day: number;
}>;
export declare function addDays(d: CivilDate, n: number): Readonly<{
    year: number;
    month: number;
    day: number;
}>;
export declare function differenceInDays(a: CivilDate, b: CivilDate): number;
export declare function addMonths(d: CivilDate, n: number): CivilDate;
export declare function describeDate(bs: CivilDate): CalendarDate;
export declare function monthGrid(year: number, month: number): (CalendarDate | null)[];
export { holidays2083 } from "./holidays.js";
/** Accept ASCII and Devanagari digits with consistent separators. */
export declare function parseBS(input: string): CivilDate | null;
export declare function weekGrid(anchor: CivilDate): (CalendarDate | null)[];
//# sourceMappingURL=index.d.ts.map