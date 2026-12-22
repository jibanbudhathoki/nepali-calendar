import {
  holidaysFor,
  ordinal,
  type CivilDate,
  type Language,
} from "../../core";
export type CalendarEvent = { date: CivilDate; title: string; color?: string };
export function indexEvents(
  events: readonly CalendarEvent[],
  showHolidays: boolean,
  lang: Language,
) {
  const map = new Map<number, CalendarEvent[]>();
  for (const event of events) {
    const key = ordinal(event.date);
    const group = map.get(key) ?? [];
    group.push(event);
    map.set(key, group);
  }
  return (date: CivilDate, _ad: CivilDate) => {
    const custom = map.get(ordinal(date)) ?? [];
    if (!showHolidays) return custom;
    return [
      ...holidaysFor(date).map((h) => ({
        date,
        title: h[lang],
        color: "#DF5C55",
      })),
      ...custom,
    ];
  };
}
