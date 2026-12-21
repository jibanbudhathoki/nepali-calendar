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
//# sourceMappingURL=index.d.ts.map