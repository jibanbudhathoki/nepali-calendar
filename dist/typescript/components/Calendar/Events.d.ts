import { type CivilDate, type Language } from "../../core/index.js";
export type CalendarEvent = {
    date: CivilDate;
    title: string;
    color?: string;
};
export declare function indexEvents(events: readonly CalendarEvent[], showHolidays: boolean, lang: Language): (date: CivilDate, _ad: CivilDate) => CalendarEvent[];
//# sourceMappingURL=Events.d.ts.map