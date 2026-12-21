import {
  holidays2083,
  iso,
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
  return (date: CivilDate, ad: CivilDate) => {
    const custom = map.get(ordinal(date)) ?? [];
    if (!showHolidays || date.year !== 2083) return custom;
    const key = iso(ad);
    return [
      ...holidays2083
        .filter((h) => h.ad === key)
        .map((h) => ({ date, title: h[lang], color: "#DF5C55" })),
      ...custom,
    ];
  };
}
