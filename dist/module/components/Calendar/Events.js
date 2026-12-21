"use strict";

import { holidays2083, iso, ordinal } from "../../core/index.js";
export function indexEvents(events, showHolidays, lang) {
  const map = new Map();
  for (const event of events) {
    const key = ordinal(event.date);
    const group = map.get(key) ?? [];
    group.push(event);
    map.set(key, group);
  }
  return (date, ad) => {
    const custom = map.get(ordinal(date)) ?? [];
    if (!showHolidays || date.year !== 2083) return custom;
    const key = iso(ad);
    return [...holidays2083.filter(h => h.ad === key).map(h => ({
      date,
      title: h[lang],
      color: "#DF5C55"
    })), ...custom];
  };
}
//# sourceMappingURL=Events.js.map