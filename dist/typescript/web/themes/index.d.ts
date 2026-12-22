import type { CSSProperties } from "react";
import type { ThemeOptions } from "../../themes/index.js";
/** CSS handles system theme changes without reading window during server rendering. */
export declare function themeProps({ theme, colors }: ThemeOptions): {
    "data-theme": "light" | "dark" | "system";
    style: CSSProperties;
};
//# sourceMappingURL=index.d.ts.map