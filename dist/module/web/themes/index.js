"use strict";

/** CSS handles system theme changes without reading window during server rendering. */
export function themeProps({
  theme = "system",
  colors = {}
}) {
  return {
    "data-theme": theme,
    style: Object.fromEntries(Object.entries(colors).map(([key, value]) => ["--nc-" + key, value]))
  };
}
//# sourceMappingURL=index.js.map