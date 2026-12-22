import type { CSSProperties } from "react";
import type { ThemeOptions } from "../../themes";

/** CSS handles system theme changes without reading window during server rendering. */
export function themeProps({ theme = "system", colors = {} }: ThemeOptions) {
  return {
    "data-theme": theme,
    style: Object.fromEntries(
      Object.entries(colors).map(([key, value]) => ["--nc-" + key, value]),
    ) as CSSProperties,
  };
}
