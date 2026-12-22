"use strict";

import { holidaysFor, ordinal } from "../../core/index.js";
export function indexEvents(events, showHolidays, lang) {
  const map = new Map();
  for (const event of events) {
    const key = ordinal(event.date);
    const group = map.get(key) ?? [];
    group.push(event);
    map.set(key, group);
  }
  return (date, _ad) => {
    const custom = map.get(ordinal(date)) ?? [];
    if (!showHolidays) return custom;
    return [...holidaysFor(date).map(h => ({
      date,
      title: h[lang],
      color: "#DF5C55"
    })), ...custom];
  };
}
//# sourceMappingURL=Events.js.map